// چرا ما — ویژگی‌های متمایز با آیکون و خطوط هندسی
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  PenTool,
  Accessibility,
  Code2,
  Rocket,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";

const REASONS = [
  {
    icon: PenTool,
    title: "طراحی اختصاصی",
    desc: "هیچ قالب آماده‌ای کپی نمی‌شود؛ هویت بصری بر اساس برند خودتان ساخته می‌شود.",
  },
  {
    icon: Accessibility,
    title: "تجربه کاربری جدی",
    desc: "مسیر کاربر از لحظهٔ ورود تا خرید یا تماس، دقیق طراحی و تست می‌شود.",
  },
  {
    icon: Code2,
    title: "کد تمیز و مستند",
    desc: "کد خوانا، ساختارمند و قابل توسعه — بدون وابستگی پنهان به ما.",
  },
  {
    icon: Rocket,
    title: "ریسپانسیو واقعی",
    desc: "نه فقط کوچک‌تر شدن دسکتاپ؛ برای موبایل واقعاً طراحی می‌شود.",
  },
  {
    icon: MessagesSquare,
    title: "ارتباط مستقیم",
    desc: "با طراح پروژه صحبت می‌کنید، نه با واسطهٔ پشتیبانی رباتیک.",
  },
  {
    icon: ShieldCheck,
    title: "پشتیبانی شفاف",
    desc: "اصلاحات و پشتیبانی طبق توافق‌نامهٔ پروژه، بدون هزینهٔ پنهان.",
  },
];

export function WhyUs() {
  return (
    <section className="grain relative py-16 md:py-24" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="چرا ما؟"
          title="تفاوت یک استودیو با یک فروشگاه قالب"
          desc="این‌ها شعار نیست؛ نحوهٔ کار ماست."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <div
              key={r.title}
              className="reveal group relative overflow-hidden rounded-3xl border border-line bg-white/70 p-6 transition hover:border-teal/60 hover:bg-white"
              style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
            >
              {/* شمارهٔ تزئینی */}
              <span
                aria-hidden
                className="absolute -top-3 left-3 text-5xl font-black text-ink/5 transition group-hover:text-teal/20"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative grid size-11 place-items-center rounded-xl bg-teal/12 text-teal-deep">
                <r.icon size={21} aria-hidden />
              </span>
              <h3 className="relative mt-4 text-[16.5px] font-black">{r.title}</h3>
              <p className="relative mt-2 text-[14px] leading-7 text-muted">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
