// ثابت‌های دامنهٔ پروژه — منبع واحد برای همهٔ صفحات و سرور

// ── وضعیت‌های سفارش (به ترتیب جریان کاری) ──
export const ORDER_STATUSES = [
  { key: "REGISTERED", label: "ثبت‌شده", tone: "neutral" },
  { key: "UNDER_REVIEW", label: "در حال بررسی", tone: "info" },
  { key: "NEEDS_MORE_INFO", label: "نیازمند اطلاعات بیشتر", tone: "warning" },
  { key: "QUOTE_SENT", label: "پیشنهاد قیمت ارسال شده", tone: "info" },
  { key: "APPROVED", label: "تأیید شده", tone: "success" },
  { key: "DESIGNING", label: "در حال طراحی", tone: "info" },
  { key: "DEVELOPING", label: "در حال برنامه‌نویسی", tone: "info" },
  { key: "TESTING", label: "در مرحله بررسی و تست", tone: "warning" },
  { key: "READY", label: "آماده تحویل", tone: "success" },
  { key: "DELIVERED", label: "تحویل داده شده", tone: "success" },
  { key: "CANCELLED", label: "لغو شده", tone: "danger" },
] as const;

export type OrderStatusKey = (typeof ORDER_STATUSES)[number]["key"];

export const STATUS_LABEL: Record<string, string> = Object.fromEntries(
  ORDER_STATUSES.map((s) => [s.key, s.label])
);

export const STATUS_TONE: Record<string, string> = Object.fromEntries(
  ORDER_STATUSES.map((s) => [s.key, s.tone])
);

/** وضعیت‌هایی که پروژه را «فعال» می‌کنند (برای شمارش ظرفیت و داشبورد) */
export const ACTIVE_STATUSES = [
  "REGISTERED",
  "UNDER_REVIEW",
  "NEEDS_MORE_INFO",
  "QUOTE_SENT",
  "APPROVED",
  "DESIGNING",
  "DEVELOPING",
  "TESTING",
  "READY",
];

// ── انواع سایت (مرحله ۲ فرم سفارش) ──
export const SITE_TYPES = [
  "فروشگاهی",
  "شرکتی",
  "شخصی",
  "آموزشی",
  "خبری",
  "وبلاگ",
  "اختصاصی",
  "سایر",
] as const;

// ── امکانات قابل انتخاب (مرحله ۳ فرم سفارش) ──
export const FEATURE_OPTIONS = [
  "پنل مدیریت",
  "سیستم ورود و ثبت‌نام",
  "سیستم جست‌وجو",
  "دسته‌بندی محصولات",
  "سیستم نظرات",
  "وبلاگ",
  "داشبورد کاربری",
  "چندزبانه بودن",
  "طراحی واکنش‌گرا",
  "اتصال به API",
  "امکانات اختصاصی",
] as const;

// ── سبک‌های ظاهری (مرحله ۴ فرم سفارش) ──
export const DESIGN_STYLES = [
  "رسمی",
  "مینیمال",
  "مدرن",
  "لوکس",
  "خلاقانه",
  "رنگارنگ",
  "تاریک",
  "روشن",
  "سایر",
] as const;

// ── محدوده‌های بودجه (مرحله ۵) ──
export const BUDGET_OPTIONS = [
  "زیر ۱۰ میلیون تومان",
  "۱۰ تا ۲۵ میلیون تومان",
  "۲۵ تا ۵۰ میلیون تومان",
  "بالای ۵۰ میلیون تومان",
  "هنوز مشخص نیست",
] as const;

// ── زمان مورد انتظار (مرحله ۵) ──
export const TIMELINE_OPTIONS = [
  "کمتر از ۲ هفته",
  "۲ تا ۴ هفته",
  "۱ تا ۲ ماه",
  "بیش از ۲ ماه",
  "انعطاف‌پذیر",
] as const;

// ── نقش‌ها ──
export const ROLES = { ADMIN: "ADMIN", CLIENT: "CLIENT" } as const;

// ── وضعیت نظرات ──
export const REVIEW_STATUSES = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

/** طول کد پیگیری: مثلاً ORD-7K2M9Q */
export const TRACKING_PREFIX = "ORD-";
