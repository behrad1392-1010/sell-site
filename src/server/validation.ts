// اعتبارسنجی ورودی‌ها با Zod — منبع واحد برای فرم‌ها و اکشن‌های سرور
import { z } from "zod";
import {
  BUDGET_OPTIONS,
  DESIGN_STYLES,
  FEATURE_OPTIONS,
  SITE_TYPES,
  TIMELINE_OPTIONS,
} from "@/lib/constants";

// الگوی ایمیل بدون وابستگی به متد نسخه‌خصوصی zod (سازگار با v3 و v4)
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const emailField = z
  .string()
  .trim()
  .min(5, "ایمیل را کامل وارد کنید")
  .max(120, "ایمیل خیلی بلند است")
  .regex(EMAIL_RE, "ایمیل معتبر نیست");

const optionalText = (max: number) =>
  z.string().trim().max(max, `حداکثر ${new Intl.NumberFormat("fa-IR").format(max)} نویسه`).optional().or(z.literal(""));

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "رمز عبور را وارد کنید").max(200),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "نام را وارد کنید").max(80),
  email: emailField,
  password: z
    .string()
    .min(8, "رمز عبور حداقل ۸ نویسه باشد")
    .max(100, "رمز عبور خیلی بلند است"),
  phone: optionalText(20),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "نام را وارد کنید").max(80),
  email: emailField,
  body: z.string().trim().min(10, "متن پیام حداقل ۱۰ نویسه باشد").max(3000),
});

export const reviewSchema = z.object({
  name: z.string().trim().min(2, "نام نمایشی را وارد کنید").max(60),
  rating: z.coerce.number().int().min(1, "امتیاز ۱ تا ۵").max(5, "امتیاز ۱ تا ۵"),
  text: z.string().trim().min(10, "متن نظر حداقل ۱۰ نویسه باشد").max(1500),
  projectTitle: optionalText(120),
});

// ── سفارش کامل (۵ مرحله + بررسی نهایی) ──
export const orderSchema = z.object({
  // ۱
  fullName: z.string().trim().min(2, "نام و نام خانوادگی را وارد کنید").max(80),
  email: emailField,
  contact: z.string().trim().min(3, "یک راه ارتباطی بنویسید (تلگرام/ایمیل/...)").max(100),
  phone: optionalText(20),
  // ۲
  siteType: z.enum(SITE_TYPES, { message: "نوع سایت را انتخاب کنید" }),
  // ۳
  features: z
    .array(z.enum(FEATURE_OPTIONS))
    .min(1, "حداقل یک امکان انتخاب کنید"),
  customFeatures: optionalText(1000),
  // ۴
  designStyle: z.enum(DESIGN_STYLES, { message: "سبک ظاهری را انتخاب کنید" }),
  designNotes: optionalText(2000),
  referenceLinks: optionalText(1000),
  // ۵
  budget: z.enum(BUDGET_OPTIONS, { message: "محدوده بودجه را انتخاب کنید" }),
  timeline: z.enum(TIMELINE_OPTIONS, { message: "زمان مورد انتظار را انتخاب کنید" }),
  notes: optionalText(3000),
});

export type OrderInput = z.infer<typeof orderSchema>;

/** تبدیل خطاهای Zod به شیء فیلد ↔ پیام فارسی */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
