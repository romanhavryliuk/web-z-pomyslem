// Простий ліміт у пам'яті процесу. На Vercel кожен інстанс має свою пам'ять,
// тож це захист від повторних кліків і примітивних ботів, а не від цілеспрямованої атаки.
// Для жорсткішого ліміту потрібне спільне сховище (наприклад, Upstash Redis).

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
// Щоб Map не росла безкінечно, якщо процес живе довго.
const MAX_TRACKED_KEYS = 1000;

const hits = new Map<string, number[]>();

/** true — запит дозволено, false — ліміт вичерпано. */
export const checkRateLimit = (key: string, now = Date.now()) => {
  const recent = (hits.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(key, recent);
    return false;
  }

  // Викидаємо найстаріший ключ (Map зберігає порядок вставки), а не всі:
  // clear() дозволяв скинути ліміт для всіх, надіславши запити з багатьох адрес.
  if (!hits.has(key) && hits.size >= MAX_TRACKED_KEYS) {
    const oldestKey = hits.keys().next().value;
    if (oldestKey !== undefined) hits.delete(oldestKey);
  }

  hits.set(key, [...recent, now]);
  return true;
};
