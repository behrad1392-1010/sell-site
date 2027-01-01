// Hero — تیتر بزرگ + دکمه‌ها + فضای گرافیکی «میز کار استودیو» با پیش‌نمایش سایت‌ها
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";
import { BrowserMock } from "@/components/ui/BrowserMock";
import { Parallax } from "./Parallax";

type Props = {
  badge: string;
  title: string;
  subtitle: string;
};

export function Hero({ badge, title, subtitle }: Props) {
  return (
    <section className="grain relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24">
      {/* شکل‌های تزئینی */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-28 right-[-6rem] size-80 rounded-full bg-teal/10 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-[-5rem] size-72 rounded-full bg-coral/10 blur-2xl"
      />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        {/* ستون متن */}
        <div className="relative z-10 text-center lg:text-start">
          {badge && (
            <span className="animate-[fadeUp_.7s_cubic-bezier(.22,1,.36,1)_both] inline-flex items-center gap-2 rounded-full border border-line bg-white/80 px-4 py-1.5 text-[12.5px] font-black text-ink-soft">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-teal" />
              </span>
              {badge}
            </span>
          )}

          <h1
            className="animate-[fadeUp_.8s_.08s_cubic-bezier(.22,1,.36,1)_both] mt-5 text-[34px] font-black leading-[1.35] tracking-tight sm:text-5xl md:text-[56px] md:leading-[1.3]"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>

          <p
            className="animate-[fadeUp_.8s_.16s_cubic-bezier(.22,1,.36,1)_both] mx-auto mt-5 max-w-xl text-[15.5px] leading-8 text-muted lg:mx-0 md:text-[17px]"
            style={{ animationDelay: "160ms" }}
          >
            {subtitle}
          </p>

          <div
            className="animate-[fadeUp_.8s_.24s_cubic-bezier(.22,1,.36,1)_both] mt-8 flex flex-wrap justify-center gap-3 lg:justify-start"
            style={{ animationDelay: "240ms" }}
          >
            <Link href="/order" className="btn btn-primary text-[15px]">
              سفارش طراحی سایت
              <ArrowLeft size={17} aria-hidden />
            </Link>
            <Link href="/portfolio" className="btn btn-ghost text-[15px]">
              <Play size={15} aria-hidden /> مشاهده نمونه‌کارها
            </Link>
          </div>

          <div
            className="animate-[fadeUp_.8s_.32s_cubic-bezier(.22,1,.36,1)_both] mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[13px] font-bold text-muted lg:justify-start"
            style={{ animationDelay: "320ms" }}
          >
            {["طراحی اختصاصی، بدون قالب آماده", "پیگیری زندهٔ پروژه", "کد تحویلی متعلق به شما"].map(
              (t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <span className="grid size-4.5 place-items-center rounded-full bg-teal/20 text-teal-deep" aria-hidden>
                    ✓
                  </span>
                  {t}
                </span>
              )
            )}
          </div>
        </div>

        {/* ستون گرافیکی — میز کار استودیو */}
        <div className="relative z-0 mx-auto w-full max-w-[34rem] lg:max-w-none">
          <Parallax>
            {/* پیش‌نمایش اصلی */}
            <div className="animate-[fadeUp_.9s_.2s_cubic-bezier(.22,1,.36,1)_both]" style={{ animationDelay: "200ms" }}>
              <BrowserMock variant="landing" url="your-brand.ir" />
            </div>

            {/* پیش‌نمایش شناور ۱ — فروشگاه */}
            <div
              className="animate-[float_7s_ease-in-out_infinite] absolute -bottom-8 -right-3 w-[46%] sm:-right-6"
              aria-hidden
            >
              <BrowserMock variant="shop" url="shop.your-brand.ir" className="shadow-[var(--shadow-lift)]" />
            </div>

            {/* پیش‌نمایش شناور ۲ — داشبورد */}
            <div
              className="animate-[float_9s_ease-in-out_infinite_reverse] absolute -top-6 -left-3 hidden w-[42%] sm:block"
              aria-hidden
            >
              <BrowserMock variant="dash" url="panel.your-brand.ir" className="shadow-[var(--shadow-lift)]" />
            </div>

            {/* برچسب شناور */}
            <div
              className="animate-[float_8s_ease-in-out_infinite] absolute -bottom-6 left-4 hidden items-center gap-2 rounded-2xl border border-line bg-white px-4 py-2.5 text-[12.5px] font-black shadow-[var(--shadow-card)] md:flex"
              aria-hidden
            >
              <span className="size-2 rounded-full bg-teal" />
              طراحی واکنش‌گرا برای همهٔ دستگاه‌ها
            </div>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
