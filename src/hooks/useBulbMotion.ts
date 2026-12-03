'use client';

import { useEffect, useRef } from 'react';

// Точка між очима в координатах групи лампочки (bulbRef у FooterIllustration: очі на cy=108).
const EYE_CENTER = { x: 98, y: 108 };
// Чим більше, тим м'якше погляд іде за курсором на відстані.
const GAZE_SOFTNESS = 100;
// Радіус (в одиницях SVG), у якому курсор «цікавить» лампочку.
const ATTENTION_RADIUS = 160;
// Цікавість, коли курсор на кнопці або на ній фокус.
const HOVER_INTEREST = 0.55;
// Максимальне «зведення» очей, коли курсор зовсім близько.
const MAX_VERGENCE = 0.12;

// Швидкості згладжування (більше — швидше доганяє ціль).
const SPEED = { interest: 9, gaze: 36, head: 9 };
// Нижче цієї різниці значення вважається досягнутим — анімація зупиняється.
const SETTLE_EPSILON = 0.001;
// Обмеження кроку кадру: після паузи вкладки рух не «стрибає».
const MAX_FRAME_SECONDS = 0.032;

// Повіки: швидко закрити, потримати, повільніше відкрити.
const EYELID_MS = { close: 60, hold: 20, open: 115 };
const BLINK_MS = 195;
// Радість після кліку: тепле світіння й підморгування правим оком.
const DELIGHT_MS = 800;
const WINK_DELAY_MS = 100;
const WINK_HOLD_MS = 90;

// Спонтанні моргання.
const FIRST_BLINK_MS = 2200;
const BLINK_INTERVAL_MS = 2800;
const BLINK_JITTER_MS = 3000;
const BLINK_AFTER_DELIGHT_MS = 1000;
// На тач-екранах лампочка іноді сама підморгує — не частіше, ніж раз на 14 с.
const AUTO_WINK_INTERVAL_MS = 14000;
// Скільки чекати після руху курсора чи дотику, перш ніж «жити своїм життям».
const POINTER_IDLE_MS = 3000;

// Погляди навколо, коли курсора немає.
const GLANCE_AFTER_DELIGHT_MS = 1400;
const GLANCE_HOLD_MS = { touch: 1100, desktop: 650 };
const GLANCE_HOLD_JITTER_TOUCH_MS = 500;
const FIRST_GLANCE_MS = { touch: 4200, desktop: 5500 };
const GLANCE_INTERVAL_MS = { touch: 4000, desktop: 5500 };
const GLANCE_JITTER_MS = 2500;

const approach = (
  current: number,
  target: number,
  speed: number,
  dt: number,
) => {
  const next = current + (target - current) * (1 - Math.exp(-speed * dt));
  return Math.abs(next - target) < SETTLE_EPSILON ? target : next;
};

const eyelid = (elapsed: number, hold = EYELID_MS.hold) => {
  if (elapsed < 0) return 1;
  if (elapsed < EYELID_MS.close) return 1 - elapsed / EYELID_MS.close;
  if (elapsed < EYELID_MS.close + hold) return 0;
  return Math.min(1, (elapsed - EYELID_MS.close - hold) / EYELID_MS.open);
};

export const useBulbMotion = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const bulbRef = useRef<SVGGElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const anchor = bulbRef.current;
    const scene = sceneRef.current;
    const button = buttonRef.current;
    if (!svg || !anchor || !scene || !button) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchScreen = window.matchMedia(
      '(hover: none) and (pointer: coarse)',
    );
    let lastAutoWink = -Infinity;
    let frame = 0;
    let inView = true;
    let previousTime = 0;
    let pointer: { x: number; y: number } | null = null;
    let hovered = false;
    let focused = false;
    let blinkStarted = -Infinity;
    let delightedStarted = -Infinity;
    let lastPointerTime = -Infinity;
    let glanceUntil = 0;
    let glanceIndex = 0;
    const surroundings = [
      { x: -0.58, y: -0.12 },
      { x: 0.52, y: 0.16 },
      { x: 0.24, y: -0.42 },
      { x: -0.2, y: 0.3 },
      { x: 0.54, y: -0.16 },
    ];
    let idleGaze = { x: 0, y: 0 };
    const gaze = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    let interest = 0;
    let blinkTimer: ReturnType<typeof setTimeout>;
    let glanceTimer: ReturnType<typeof setTimeout>;
    const active = () => inView && !document.hidden;

    const update = (now: number) => {
      frame = 0;
      if (!active()) return;
      const dt = Math.min(
        (now - previousTime) / 1000 || 1 / 60,
        MAX_FRAME_SECONDS,
      );
      previousTime = now;

      // Одна матриця до запису стилів (без зайвих перерахунків layout); спільна для всіх частин обличчя.
      const matrix = anchor.getScreenCTM();
      const local =
        pointer && matrix
          ? new DOMPoint(pointer.x, pointer.y).matrixTransform(matrix.inverse())
          : null;
      let targetX = 0;
      let targetY = 0;
      let proximity = 0;
      if (local && !reduced.matches) {
        const dx = local.x - EYE_CENTER.x;
        const dy = local.y - EYE_CENTER.y;
        const distance = Math.hypot(dx, dy);
        targetX = dx / (distance + GAZE_SOFTNESS);
        targetY = dy / (distance + GAZE_SOFTNESS);
        proximity = Math.max(0, 1 - distance / ATTENTION_RADIUS);
      } else if (!reduced.matches && now < glanceUntil) {
        targetX = idleGaze.x;
        targetY = idleGaze.y;
      }

      const desiredInterest = Math.max(
        proximity,
        hovered || focused ? HOVER_INTEREST : 0,
      );
      interest = reduced.matches
        ? desiredInterest
        : approach(interest, desiredInterest, SPEED.interest, dt);
      for (const axis of ['x', 'y'] as const) {
        const target = reduced.matches ? 0 : axis === 'x' ? targetX : targetY;
        gaze[axis] = reduced.matches
          ? 0
          : approach(gaze[axis], target, SPEED.gaze, dt);
        head[axis] = reduced.matches
          ? 0
          : approach(head[axis], target, SPEED.head, dt);
      }

      const delightElapsed = now - delightedStarted;
      const delighted = delightElapsed < DELIGHT_MS;
      const warmth = delighted
        ? Math.sin((Math.PI * Math.max(0, delightElapsed)) / DELIGHT_MS)
        : 0;
      const blinkElapsed = now - blinkStarted;
      const blinking = !reduced.matches && blinkElapsed < BLINK_MS;
      const blinkOpen = blinking ? eyelid(blinkElapsed) : 1;
      const winkOpen =
        delighted && !reduced.matches
          ? eyelid(delightElapsed - WINK_DELAY_MS, WINK_HOLD_MS)
          : 1;
      const properties: Record<string, number> = {
        '--gaze-x': gaze.x,
        '--gaze-y': gaze.y,
        '--look-x': head.x,
        '--look-y': head.y,
        '--interest': interest,
        '--vergence': reduced.matches ? 0 : proximity * MAX_VERGENCE,
        '--joy': warmth,
        '--left-open': blinkOpen,
        '--right-open': Math.min(blinkOpen, winkOpen),
      };
      for (const [name, value] of Object.entries(properties)) {
        svg.style.setProperty(name, String(value));
      }
      scene.dataset.expression = delighted
        ? 'delighted'
        : local || hovered || focused
          ? 'attentive'
          : 'idle';

      const moving =
        gaze.x !== targetX ||
        gaze.y !== targetY ||
        head.x !== targetX ||
        head.y !== targetY ||
        interest !== desiredInterest;
      if (
        (!reduced.matches && (moving || blinking || now < glanceUntil)) ||
        delighted
      ) {
        frame = requestAnimationFrame(update);
      }
    };
    const schedule = () => {
      if (!frame && active()) {
        previousTime = performance.now();
        frame = requestAnimationFrame(update);
      }
    };
    const track = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || reduced.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      lastPointerTime = performance.now();
      glanceUntil = 0;
      schedule();
    };
    const reset = () => {
      pointer = null;
      glanceUntil = 0;
      schedule();
    };
    const touch = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return;
      lastPointerTime = performance.now();
      glanceUntil = 0;
      schedule();
    };
    const leaveWindow = (event: PointerEvent) => {
      if (!event.relatedTarget) reset();
    };
    const enter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      hovered = true;
      schedule();
    };
    const leave = () => {
      hovered = false;
      schedule();
    };
    const focus = () => {
      focused = button.matches(':focus-visible');
      schedule();
    };
    const blur = () => {
      focused = false;
      schedule();
    };
    const delight = () => {
      if (performance.now() - delightedStarted < DELIGHT_MS) return;
      delightedStarted = performance.now();
      // Навмисне підморгування має завершитись до наступного спонтанного моргання.
      blinkStarted = -Infinity;
      schedule();
    };
    const blink = () => {
      if (
        active() &&
        !reduced.matches &&
        performance.now() - delightedStarted > BLINK_AFTER_DELIGHT_MS
      ) {
        if (
          touchScreen.matches &&
          performance.now() - lastAutoWink > AUTO_WINK_INTERVAL_MS &&
          performance.now() - lastPointerTime > POINTER_IDLE_MS &&
          performance.now() > glanceUntil
        ) {
          lastAutoWink = performance.now();
          delight();
        } else {
          blinkStarted = performance.now();
          schedule();
        }
      }
      blinkTimer = setTimeout(
        blink,
        BLINK_INTERVAL_MS + Math.random() * BLINK_JITTER_MS,
      );
    };
    const glance = () => {
      // Короткий погляд убік — лише коли немає курсора, на який варто дивитись.
      if (
        active() &&
        !reduced.matches &&
        !pointer &&
        !hovered &&
        !focused &&
        performance.now() - delightedStarted > GLANCE_AFTER_DELIGHT_MS &&
        performance.now() - lastPointerTime > POINTER_IDLE_MS
      ) {
        // Щоразу інший напрямок, з паузою, щоб «роздивитись».
        glanceIndex =
          (glanceIndex +
            1 +
            Math.floor(Math.random() * (surroundings.length - 1))) %
          surroundings.length;
        idleGaze = surroundings[glanceIndex];
        glanceUntil =
          performance.now() +
          (touchScreen.matches
            ? GLANCE_HOLD_MS.touch + Math.random() * GLANCE_HOLD_JITTER_TOUCH_MS
            : GLANCE_HOLD_MS.desktop);
        schedule();
      }
      glanceTimer = setTimeout(
        glance,
        (touchScreen.matches
          ? GLANCE_INTERVAL_MS.touch
          : GLANCE_INTERVAL_MS.desktop) +
          Math.random() * GLANCE_JITTER_MS,
      );
    };
    blinkTimer = setTimeout(blink, FIRST_BLINK_MS);
    glanceTimer = setTimeout(
      glance,
      touchScreen.matches ? FIRST_GLANCE_MS.touch : FIRST_GLANCE_MS.desktop,
    );

    const visibility = () => {
      scene.dataset.paused = String(!active());
      if (active()) {
        schedule();
      } else {
        if (document.hidden) pointer = null;
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      visibility();
    });
    observer.observe(svg);
    window.addEventListener('pointermove', track, { passive: true });
    window.addEventListener('pointerdown', touch, { passive: true });
    window.addEventListener('pointerout', leaveWindow);
    window.addEventListener('blur', reset);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', visibility);
    reduced.addEventListener('change', reset);
    button.addEventListener('pointerenter', enter);
    button.addEventListener('pointerleave', leave);
    button.addEventListener('focus', focus);
    button.addEventListener('blur', blur);
    button.addEventListener('click', delight);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(blinkTimer);
      clearTimeout(glanceTimer);
      observer.disconnect();
      window.removeEventListener('pointermove', track);
      window.removeEventListener('pointerdown', touch);
      window.removeEventListener('pointerout', leaveWindow);
      window.removeEventListener('blur', reset);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', visibility);
      reduced.removeEventListener('change', reset);
      button.removeEventListener('pointerenter', enter);
      button.removeEventListener('pointerleave', leave);
      button.removeEventListener('focus', focus);
      button.removeEventListener('blur', blur);
      button.removeEventListener('click', delight);
    };
  }, []);

  return { svgRef, bulbRef, sceneRef, buttonRef };
};
