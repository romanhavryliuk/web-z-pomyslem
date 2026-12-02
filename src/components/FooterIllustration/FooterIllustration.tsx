'use client';

import { useId } from 'react';
import type { CSSProperties } from 'react';
import { footer } from '@/content/pl';
import { useBulbMotion } from '@/hooks/useBulbMotion';
import css from './FooterIllustration.module.css';

// Очі в системі координат лампочки (як у Hero): ліве й праве.
const EYES = [
  { x: 78, side: 1, open: 'var(--left-open)' },
  { x: 118, side: -1, open: 'var(--right-open)' },
] as const;

export const FooterIllustration = () => {
  const { svgRef, bulbRef, sceneRef, buttonRef } = useBulbMotion();
  const eyeId = useId();

  return (
    <div ref={sceneRef} className={css.scene}>
      <svg
        ref={svgRef}
        className={css.svg}
        viewBox="0 0 560 200"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="f-glow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#F7D88A" stopOpacity="0.7" />
            <stop offset="1" stopColor="#F5EEE3" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="f-bulb" cx="0.36" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFE7A8" />
            <stop offset="0.55" stopColor="#F2BE4A" />
            <stop offset="1" stopColor="#D4952A" />
          </radialGradient>
          <linearGradient id="f-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D9643A" />
            <stop offset="1" stopColor="#9A3F1E" />
          </linearGradient>
          <radialGradient id="f-s2" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#D3DEC8" />
            <stop offset="1" stopColor="#8FA47F" />
          </radialGradient>
          <radialGradient id="f-s3" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#F6D3C5" />
            <stop offset="1" stopColor="#D3917A" />
          </radialGradient>
        </defs>
        <circle
          className={css.glow}
          cx="96"
          cy="96"
          r="96"
          fill="url(#f-glow)"
        />
        <ellipse
          cx="96"
          cy="190"
          rx="54"
          ry="8"
          fill="#2A211C"
          opacity="0.14"
        />
        <g
          className={css.rays}
          stroke="#E2A73A"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M96 14v-12" />
          <path d="M54 30l-10-10" />
          <path d="M138 30l10-10" />
        </g>
        <g ref={bulbRef} transform="translate(40 22) scale(0.66)">
          <g className={css.bulb}>
            <path
              d="M100 20C150 20 180 58 180 100C180 132 160 152 146 170C138 180 134 190 134 200H66C66 190 62 180 54 170C40 152 20 132 20 100C20 58 50 20 100 20Z"
              fill="url(#f-bulb)"
            />
            <ellipse
              cx="70"
              cy="64"
              rx="16"
              ry="26"
              transform="rotate(-24 70 64)"
              fill="#FFFFFF"
              opacity="0.5"
            />
            <g className={css.face}>
              {EYES.map((eye, index) => (
                <g
                  key={eye.x}
                  style={
                    {
                      '--lid-open': eye.open,
                      '--eye-side': eye.side,
                    } as CSSProperties
                  }
                >
                  <defs>
                    <clipPath id={`${eyeId}-${index}`}>
                      <ellipse
                        className={css.aperture}
                        cx={eye.x}
                        cy="108"
                        rx="14"
                        ry="17"
                        style={{ transformOrigin: `${eye.x}px 108px` }}
                      />
                    </clipPath>
                  </defs>
                  <g className={css.eyeShape}>
                    <g clipPath={`url(#${eyeId}-${index})`}>
                      <ellipse
                        cx={eye.x}
                        cy="108"
                        rx="14"
                        ry="17"
                        fill="#FFF9E9"
                      />
                      <g className={css.pupil}>
                        <g
                          className={css.iris}
                          style={{ transformOrigin: `${eye.x}px 108px` }}
                        >
                          <ellipse
                            cx={eye.x}
                            cy="108"
                            rx="7.2"
                            ry="9.4"
                            fill="#2A211C"
                          />
                          <circle
                            cx={eye.x + 2}
                            cy="105"
                            r="2.6"
                            fill="#FFFFFF"
                          />
                          <circle
                            cx={eye.x - 2}
                            cy="111"
                            r="1"
                            fill="#FFFFFF"
                            opacity="0.35"
                          />
                        </g>
                      </g>
                    </g>
                    <path
                      className={css.closedLid}
                      d={`M${eye.x - 12} 110Q${eye.x} 115 ${eye.x + 12} 110`}
                      stroke="#744819"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                </g>
              ))}
              <g
                stroke="#9A651F"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              >
                <path className={css.browLeft} d="M66 84Q77 78 87 83" />
                <path className={css.browRight} d="M109 83Q120 78 130 84" />
              </g>
              <path
                className={css.smile}
                d="M84 130Q98 143 112 130"
                stroke="#2A211C"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse
                cx="62"
                cy="126"
                rx="10"
                ry="6"
                fill="#D9643A"
                opacity="0.45"
              />
              <ellipse
                cx="134"
                cy="126"
                rx="10"
                ry="6"
                fill="#D9643A"
                opacity="0.45"
              />
            </g>
            <rect
              x="62"
              y="198"
              width="76"
              height="16"
              rx="8"
              fill="url(#f-base)"
            />
            <rect
              x="65"
              y="214"
              width="70"
              height="15"
              rx="7.5"
              fill="url(#f-base)"
            />
            <rect
              x="69"
              y="229"
              width="62"
              height="14"
              rx="7"
              fill="url(#f-base)"
            />
          </g>
        </g>
        <circle cx="236" cy="166" r="26" fill="url(#f-s2)" />
        <circle cx="296" cy="182" r="14" fill="url(#f-s3)" />
        <circle cx="200" cy="96" r="8" fill="url(#f-s3)" />
      </svg>
      <button
        ref={buttonRef}
        className={css.bulbButton}
        type="button"
        aria-label={footer.bulbLabel}
        title={footer.bulbLabel}
      />
    </div>
  );
};
