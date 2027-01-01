// نمونه‌کارهای منتخب — چیدمان نامتقارن با موکاپ مرورگر
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrowserMock, type MockVariant } from "@/components/ui/BrowserMock";
import { EmptyState } from "@/components/ui/EmptyState";
import { parseJson } from "@/lib/utils";
import { FolderOpen } from "lucide-react";

type Item = {
  id: string;
  slug: string;
  title: string;
  type: string;
  summary: string;
  techs: string;
  liveUrl: string | null;
};

/** نگاشت نوع پروژه به واریانت موکاپ */
function variantFor(type: string): MockVariant {
  if (type.includes("فروش")) return "shop";
  if (type.includes("شرکت")) return "corp";
  if (type.includes("شخصی") || type.includes("رزومه")) return "personal";
  if (type.includes("خبر") || type.includes("مجله") || type.includes("وبلاگ")) return "blog";
  if (type.includes("داشبورد") || type.includes("پنل")) return "dash";
  return "landing";
}

export function PortfolioSection({ items }: { items: Item[] }) {
  return (
    <section className="dark-section relative py-16 md:py-24" aria-labelledby="portfolio-title">
      <div className="container-x">
        <SectionHeading
          light
          eyebrow="نمونه‌کارها"
          title="پروژه‌هایی که با فکر ساخته شده‌اند"
          desc="هر پروژه داستان خودش را دارد: مشکل اولیه، ایدهٔ طراحی و نتیجه‌ای که برای مشتری ساخت."
        />

        {items.length === 0 ? (
          <EmptyState
            light
            icon={FolderOpen}
            title="هنوز نمونه‌کاری منتشر نشده"
            desc="به‌زودی پروژه‌های انجام‌شده به همراه جزئیات و داستانشان اینجا قرار می‌گیرند."
            action={
              <Link href="/order" className="btn btn-accent mt-2">
                اولین پروژهٔ تو اینجا شروع می‌شود
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-12">
            {items.map((item, i) => {
              const techs = parseJson<string[]>(item.techs, []);
              const wide = i % 3 === 0; // چیدمان نامتقارن: هر ۳ تا، یکی بزرگ
              return (
                <article
                  key={item.id}
                  className={`reveal group relative overflow-hidden rounded-3xl border border-line-dark bg-ink-soft/70 p-5 transition hover:border-teal/50 md:p-6 ${
                    wide ? "md:col-span-7" : "md:col-span-5"
                  }`}
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                >
                  <BrowserMock
                    variant={variantFor(item.type)}
                    url={`${item.slug}.example`}
                    className="transition-transform duration-500 group-hover:-translate-y-1.5"
                  />

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-teal/15 px-2.5 py-0.5 text-[11.5px] font-black text-teal">
                        {item.type}
                      </span>
                      <h3 className="mt-2 text-lg font-black text-ivory">{item.title}</h3>
                      <p className="mt-1.5 text-[13.5px] leading-7 text-ivory/60">{item.summary}</p>
                    </div>
                  </div>

                  {techs.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="تکنولوژی‌ها">
                      {techs.map((t) => (
                        <li
                          key={t}
                          className="rounded-lg border border-line-dark px-2 py-0.5 text-[11.5px] text-ivory/65"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 flex items-center gap-4">
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-black text-teal"
                    >
                      جزئیات پروژه
                      <ArrowLeft size={14} aria-hidden />
                    </Link>
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-ivory/70 transition hover:text-ivory"
                      >
                        نسخه زنده
                        <ExternalLink size={13} aria-hidden />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {items.length > 0 && (
          <div className="reveal mt-9 text-center">
            <Link href="/portfolio" className="btn btn-accent">
              مشاهدهٔ همهٔ نمونه‌کارها
              <ArrowLeft size={16} aria-hidden />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
