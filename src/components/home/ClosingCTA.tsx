// CTA پایانی — جملهٔ نهایی طبق خواستهٔ پروژه
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="cta-title">
      <div className="container-x">
        <div className="dark-section reveal relative overflow-hidden rounded-[2.25rem] px-6 py-14 text-center md:px-14 md:py-20">
          {/* تزئینات */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-1/4 size-64 rounded-full bg-teal/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 left-1/4 size-64 rounded-full bg-coral/20 blur-3xl"
          />

          <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl border border-teal/40 bg-teal/15 text-teal">
            <Sparkles size={26} aria-hidden />
          </span>

          <h2
            id="cta-title"
            className="mx-auto max-w-2xl text-[28px] font-black leading-[1.5] text-ivory sm:text-4xl md:text-[42px] md:leading-[1.45]"
          >
            ایده‌ات را به یک تجربهٔ دیجیتال واقعی تبدیل کن.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-8 text-ivory/70">
            همین الان درخواستت را ثبت کن؛ ظرف حداکثر ۲ روز کاری پیشنهاد اولیه را برایت
            می‌فرستیم.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/order" className="btn btn-accent text-[15px]">
              ثبت سفارش طراحی سایت
              <ArrowLeft size={17} aria-hidden />
            </Link>
            <Link
              href="/contact"
              className="btn border border-ivory/30 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory text-[15px]"
            >
              اول سؤالی دارم
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
