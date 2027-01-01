// فهرست نمونه‌کارها — با فیلتر نوع پروژه
import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen, ArrowLeft, ExternalLink } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { BrowserMock, type MockVariant } from "@/components/ui/BrowserMock";
import { parseJson } from "@/lib/utils";

export const metadata: Metadata = {
  title: "نمونه‌کارها",
  description:
    "پروژه‌های طراحی و توسعهٔ وب انجام‌شده، همراه با داستان کامل: مشکل، ایده، راه‌حل و نتیجه.",
};

function variantFor(type: string): MockVariant {
  if (type.includes("فروش")) return "shop";
  if (type.includes("شرکت")) return "corp";
  if (type.includes("شخصی") || type.includes("رزومه")) return "personal";
  if (type.includes("خبر") || type.includes("مجله") || type.includes("وبلاگ")) return "blog";
  if (type.includes("داشبورد") || type.includes("پنل")) return "dash";
  return "landing";
}

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  const all = await db.portfolio.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  const types = Array.from(new Set(all.map((p) => p.type).filter(Boolean)));
  const items = type ? all.filter((p) => p.type === type) : all;

  return (
    <>
      <PageHeader
        eyebrow="نمونه‌کارها"
        title="پروژه‌هایی که داستان دارند"
        desc="برای هر پروژه می‌خوانی که مشکل اولیه چه بود، چه ایده‌ای پیاده شد و نتیجه چه شد."
        crumbs={[{ href: "/", label: "خانه" }, { label: "نمونه‌کارها" }]}
      >
        {types.length > 1 && (
          <div className="flex flex-wrap gap-2" role="navigation" aria-label="فیلتر نوع پروژه">
            <Link
              href="/portfolio"
              className={`rounded-full border px-4 py-1.5 text-[13px] font-black transition ${
                !type ? "border-ink bg-ink text-ivory" : "border-line bg-white text-ink-soft hover:border-ink/40"
              }`}
            >
              همه ({all.length})
            </Link>
            {types.map((t) => (
              <Link
                key={t}
                href={`/portfolio?type=${encodeURIComponent(t)}`}
                className={`rounded-full border px-4 py-1.5 text-[13px] font-black transition ${
                  type === t
                    ? "border-ink bg-ink text-ivory"
                    : "border-line bg-white text-ink-soft hover:border-ink/40"
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        )}
      </PageHeader>

      <section className="pb-16 md:pb-24">
        <div className="container-x">
          {items.length === 0 ? (
            <EmptyState
              icon={FolderOpen}
              title={type ? "پروژه‌ای با این دسته‌بندی نیست" : "هنوز نمونه‌کاری منتشر نشده"}
              desc="به‌زودی پروژه‌های انجام‌شده با جزئیات کامل اینجا قرار می‌گیرد."
              action={
                type ? (
                  <Link href="/portfolio" className="btn btn-ghost mt-1">
                    نمایش همهٔ پروژه‌ها
                  </Link>
                ) : undefined
              }
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => {
                const techs = parseJson<string[]>(p.techs, []);
                return (
                  <article
                    key={p.id}
                    className="reveal cut-card group flex flex-col overflow-hidden !p-0"
                    style={{ "--reveal-delay": `${(i % 3) * 80}ms` } as React.CSSProperties}
                  >
                    <div className="p-4 pb-0">
                      <BrowserMock
                        variant={variantFor(p.type)}
                        url={`${p.slug}.example`}
                        className="transition-transform duration-500 group-hover:-translate-y-1"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="w-fit rounded-full bg-teal/12 px-2.5 py-0.5 text-[11.5px] font-black text-teal-deep">
                        {p.type}
                      </span>
                      <h2 className="mt-2.5 text-[17px] font-black">{p.title}</h2>
                      <p className="mt-2 flex-1 text-[13.5px] leading-7 text-muted">{p.summary}</p>

                      {techs.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {techs.map((t) => (
                            <li key={t} className="rounded-lg border border-line px-2 py-0.5 text-[11.5px] text-muted">
                              {t}
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-4 flex items-center gap-4 border-t border-line pt-4">
                        <Link
                          href={`/portfolio/${p.slug}`}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-black"
                        >
                          داستان پروژه
                          <ArrowLeft size={14} aria-hidden />
                        </Link>
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-muted transition hover:text-ink"
                          >
                            نسخهٔ زنده
                            <ExternalLink size={13} aria-hidden />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
