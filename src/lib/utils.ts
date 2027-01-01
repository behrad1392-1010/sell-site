import { randomBytes } from "node:crypto";
import { TRACKING_PREFIX } from "./constants";

/** اتصال کلاس‌ها (جایگزین سبک clsx بدون وابستگی اضافه) */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** کد پیگیری یکتا: ORD-A1B2C3 */
export function makeTrackingCode(): string {
  return TRACKING_PREFIX + randomBytes(4).toString("hex").toUpperCase().slice(0, 6);
}

/** slug انگلیسی از متن فارسی/انگلیسی */
export function slugify(input: string): string {
  const s = input
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
  return s || randomBytes(3).toString("hex");
}

/** عدد فارسی با جداکنندهٔ هزارگان */
export function formatPrice(n: number): string {
  return new Intl.NumberFormat("fa-IR").format(n);
}

/** تاریخ فارسی */
export function formatDate(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/** تاریخ و ساعت فارسی */
export function formatDateTime(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

/** امن‌سازی متن برای نمایش (XSS) — اگر جایی از dangerouslySetInnerHTML استفاده شد */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** پارس امن JSON (در SQLite به‌صورت رشته ذخیره می‌شود) */
export function parseJson<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
