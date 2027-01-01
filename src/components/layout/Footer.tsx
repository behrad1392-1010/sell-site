// فوتر — اطلاعات تماس و لینک‌ها از تنظیمات دیتابیس خوانده می‌شود
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { db } from "@/server/db";
import { Mail, Phone, Send, MapPin } from "lucide-react";

/** آیکون اینستاگرام (lucide آیکون‌های برند را حذف کرده — SVG داخلی) */
function InstagramIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const ORDER_LINKS = [
  { href: "/order", label: "ثبت سفارش" },
  { href: "/track", label: "پیگیری سفارش" },
  { href: "/services", label: "مقایسه خدمات" },
  { href: "/faq", label: "سؤالات متداول" },
];

const ACCOUNT_LINKS = [
  { href: "/auth/login", label: "ورود" },
  { href: "/auth/register", label: "ثبت‌نام" },
  { href: "/account/orders", label: "سفارش‌های من" },
];

export async function Footer() {
  let settings: {
    brandName: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
    instagram: string;
    telegram: string;
    footerNote: string;
  } | null = null;
  try {
    settings = await db.siteSettings.findFirst({
      select: {
        brandName: true,
        contactEmail: true,
        contactPhone: true,
        address: true,
        instagram: true,
        telegram: true,
        footerNote: true,
      },
    });
  } catch {
    settings = null; // دیتابیس هنوز seed نشده — فوتر با محتوای پیش‌فرض
  }

  const brand = settings?.brandName || "استودیو طراحی وب";
  const year = new Intl.NumberFormat("fa-IR").format(new Date().getFullYear());

  return (
    <footer className="dark-section relative mt-auto">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* ستون ۱ — برند */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-teal text-ink">
              <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden>
                <circle cx="12" cy="12" r="3.2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="9.5" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(35 12 12)" />
                <ellipse cx="12" cy="12" rx="9.5" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(-35 12 12)" />
              </svg>
            </span>
            <span className="text-lg font-black">{brand}</span>
          </div>
          <p className="text-[14px] leading-8 text-ivory/70">
            طراحی و ساخت وب‌سایت‌های اختصاصی با تمرکز بر تجربه کاربری، کد تمیز و
            ظاهری که برند شما را متفاوت نشان دهد.
          </p>
          <div className="flex gap-2">
            {settings?.telegram && (
              <a
                href={settings.telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تلگرام"
                className="grid size-10 place-items-center rounded-xl border border-line-dark text-ivory/80 transition hover:border-teal hover:text-teal"
              >
                <Send size={17} />
              </a>
            )}
            {settings?.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام"
                className="grid size-10 place-items-center rounded-xl border border-line-dark text-ivory/80 transition hover:border-teal hover:text-teal"
              >
                <InstagramIcon size={17} />
              </a>
            )}
            {settings?.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                aria-label="ایمیل"
                className="grid size-10 place-items-center rounded-xl border border-line-dark text-ivory/80 transition hover:border-teal hover:text-teal"
              >
                <Mail size={17} />
              </a>
            )}
          </div>
        </div>

        {/* ستون ۲ — صفحات */}
        <nav aria-label="لینک‌های سایت" className="space-y-3">
          <h3 className="text-sm font-black text-teal">سایت</h3>
          <ul className="space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[14px] text-ivory/75 transition hover:text-teal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ستون ۳ — سفارش */}
        <nav aria-label="لینک‌های سفارش" className="space-y-3">
          <h3 className="text-sm font-black text-teal">سفارش</h3>
          <ul className="space-y-2.5">
            {ORDER_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[14px] text-ivory/75 transition hover:text-teal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="pt-3 text-sm font-black text-coral">حساب کاربری</h3>
          <ul className="space-y-2.5">
            {ACCOUNT_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-[14px] text-ivory/75 transition hover:text-coral">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ستون ۴ — تماس */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-teal">تماس با ما</h3>
          <ul className="space-y-3 text-[14px] text-ivory/75">
            {settings?.contactPhone && (
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-teal" aria-hidden />
                <a href={`tel:${settings.contactPhone}`} className="ltr num" dir="ltr">
                  {settings.contactPhone}
                </a>
              </li>
            )}
            {settings?.contactEmail && (
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-teal" aria-hidden />
                <a href={`mailto:${settings.contactEmail}`} className="ltr" dir="ltr">
                  {settings.contactEmail}
                </a>
              </li>
            )}
            {settings?.address && (
              <li className="flex items-center gap-2.5">
                <MapPin size={16} className="shrink-0 text-teal" aria-hidden />
                <span>{settings.address}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-5 text-[13px] text-ivory/55 md:flex-row">
          <p>
            © {year} {brand} — تمام حقوق محفوظ است.
          </p>
          {settings?.footerNote && <p>{settings.footerNote}</p>}
        </div>
      </div>
    </footer>
  );
}
