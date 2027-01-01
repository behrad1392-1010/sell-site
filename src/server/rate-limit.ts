// محدودسازی تلاش‌ها در حافظهٔ Local (برای جلوگیری از brute-force ورود)
// برای استقرار چندکاره بعداً می‌توان آن را با دیتابیس جایگزین کرد.

type Bucket = { hits: number[] };

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = buckets.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);
  if (bucket.hits.length >= limit) {
    buckets.set(key, bucket);
    return false; // رد شد
  }
  bucket.hits.push(now);
  buckets.set(key, bucket);
  return true; // مجاز
}

/** پاک‌سازی دوره‌ای تا حافظه رشد نکند */
if (typeof setInterval === "function") {
  setInterval(
    () => {
      const now = Date.now();
      for (const [key, bucket] of buckets) {
        if (!bucket.hits.length || now - Math.max(...bucket.hits) > 60 * 60 * 1000) {
          buckets.delete(key);
        }
      }
    },
    10 * 60 * 1000
  ).unref?.();
}
