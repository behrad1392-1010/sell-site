// ناوبری مشترک — در ماژول بدون "use client" تا هم سرور و هم کلاینت بتوانند بخوانند
export type NavItem = { href: string; label: string };

export const NAV_ITEMS: NavItem[] = [
  { href: "/services", label: "خدمات" },
  { href: "/portfolio", label: "نمونه‌کارها" },
  { href: "/reviews", label: "نظرات" },
  { href: "/faq", label: "سؤالات متداول" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
];
