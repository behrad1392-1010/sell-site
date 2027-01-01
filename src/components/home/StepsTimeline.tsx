// تایم‌لاین مراحل سفارش — افقی در دسکتاپ، عمودی در موبایل
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const STEPS = [
  { title: "ثبت درخواست", desc: "فرم چندمرحله‌ای را پر می‌کنید و کد پیگیری می‌گیرید." },
  { title: "بررسی نیازها", desc: "درخواست را بررسی می‌کنیم و در صورت لازم سؤال می‌پرسیم." },
  { title: "پیشنهاد قیمت", desc: "برآورد هزینه و زمان‌بندی اولیه برایتان ارسال می‌شود." },
  { title: "تأیید سفارش", desc: "قیمت و برنامه را تأیید می‌کنید؛ پروژه رسماً شروع می‌شود." },
  { title: "طراحی و برنامه‌نویسی", desc: "طراحی رابط کاربری، سپس پیاده‌سازی و اتصال بخش‌ها." },
  { title: "نمایش پیش‌نمایش", desc: "نسخهٔ کامل را می‌بینید و اصلاحات را ثبت می‌کنید." },
  { title: "تحویل پروژه", desc: "دسترسی‌ها و کدها کامل تحویل داده می‌شود؛ مالکیت با شماست." },
];

export function StepsTimeline() {
  return (
    <section className="dark-section relative py-16 md:py-24" aria-labelledby="steps-title">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="مسیر پروژه"
          title="از ثبت درخواست تا تحویل، همه‌چیز شفاف است"
          desc="هر مرحله در پنل کاربری‌تان ثبت و به‌روزرسانی می‌شود؛ هیچ‌وقت در تاریکی نمی‌مانید."
        />

        <ol className="relative grid gap-8 md:grid-cols-4 md:gap-5 lg:grid-cols-7">
          {/* خط افقی (دسکتاپ) */}
          <span
            aria-hidden
            className="reveal absolute inset-x-0 top-[26px] hidden h-px bg-gradient-to-l from-teal/60 via-line-dark to-line-dark md:block"
          />
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="reveal relative flex gap-4 md:flex-col md:gap-3"
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
            >
              <span className="relative z-10 grid size-[52px] shrink-0 place-items-center rounded-2xl border border-line-dark bg-ink text-[15px] font-black text-teal shadow-[0_0_0_6px_rgba(23,25,35,1)]">
                {new Intl.NumberFormat("fa-IR").format(i + 1)}
              </span>
              <div className="md:pr-0">
                <h3 className="text-[15px] font-black leading-6 text-ivory">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-7 text-ivory/60">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="reveal mt-11 text-center">
          <Link href="/order" className="btn btn-accent">
            شروع مرحلهٔ اول — ثبت درخواست
            <ArrowLeft size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
