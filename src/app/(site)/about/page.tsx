// صفحهٔ دربارهٔ ما — متن از تنظیمات سایت (قابل ویرایش در پنل مدیر)
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Target, Users, Sparkles, Handshake } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrowserMock } from "@/components/ui/BrowserMock";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "دربارهٔ ما",
  description:
    "استودیوی طراحی وب با رویکرد اختصاصی: بدون قالب آماده، با تمرکز بر تجربه کاربری، کد تمیز و پشتیبانی شفاف.",
};

const VALUES = [
  { icon: Target, title: "دقیق کار می‌کنیم", desc: "قبل از طراحی، هدف و مخاطب را مشخص می‌کنیم؛ بدون هدف، طراحی فقط تزئین است." },
  { icon: Users, title: "با خودت کار می‌کنیم", desc: "با طراح و برنامه‌نویس پروژه مستقیم صحبت می‌کنی، نه با لایه‌های پشتیبانی." },
  { icon: Sparkles, title: "قالب آماده نمی‌فروشیم", desc: "هر پروژه از صفر بر اساس هویت برند شما طراحی می‌شود." },
  { icon: Handshake, title: "شفاف تا آخر", desc: "قیمت، زمان‌بندی و مالکیت کدها از اول مشخص است؛ چیزی پنهان نمی‌ماند." },
];

export default async function AboutPage() {
  const settings = await db.siteSettings.findFirst({
    select: { aboutText: true, brandName: true, workingHours: true },
  });

  const stats = [
    { value: "۱۰۰٪", label: "طراحی اختصاصی" },
    { value: "۳۰ روز", label: "پشتیبانی رایگان پس از تحویل" },
    { value: "۷ مرحله", label: "شفافیت در فرآیند پروژه" },
    { value: "شما", label: "مالک نهایی کدها" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="دربارهٔ ما"
        title="یک استودیوی کوچک، متمرکز روی پروژه‌های واقعی"
        desc="ما قالب آماده نمی‌فروشیم؛ پروژه‌ای می‌سازیم که برای کسب‌وکار تو کار کند."
        crumbs={[{ href: "/", label: "خانه" }, { label: "دربارهٔ ما" }]}
      />

      <section className="pb-14">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <article className="cut-card p-6 md:p-8">
            <h2 className="mb-4 text-xl font-black">دربارهٔ {settings?.brandName ?? "ما"}</h2>
            <p className="whitespace-pre-line text-[15px] leading-9 text-ink-soft">
              {settings?.aboutText ??
                "ما یک استودیوی کوچک و متمرکز هستیم که پروژه‌ها را با قالب تکراری نمی‌سازیم."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/order" className="btn btn-primary">
                شروع پروژه
                <ArrowLeft size={16} aria-hidden />
              </Link>
              <Link href="/portfolio" className="btn btn-ghost">
                دیدن نمونه‌کارها
              </Link>
            </div>
          </article>

          <div className="reveal">
            <BrowserMock variant="corp" url="studio.example" />
          </div>
        </div>
      </section>

      <section className="dark-section py-14 md:py-20">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="reveal text-center">
                <div className="text-3xl font-black text-teal md:text-4xl">{s.value}</div>
                <div className="mt-2 text-[13.5px] leading-7 text-ivory/65">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="ارزش‌های ما"
            title="چه چیزی برایمان جدی است"
            desc="این‌ها چهار اصلی است که در همهٔ پروژه‌ها رعایت می‌کنیم."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="reveal cut-card flex gap-4 p-6"
                style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-teal">
                  <v.icon size={22} aria-hidden />
                </span>
                <div>
                  <h3 className="text-[16.5px] font-black">{v.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-7 text-muted">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
