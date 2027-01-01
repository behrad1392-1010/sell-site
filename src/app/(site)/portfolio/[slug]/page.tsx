// داستان کامل یک پروژه — مشکل، ایده، راه‌حل، نتیجه
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Lightbulb, Wrench, Target, TrendingUp } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { BrowserMock, type MockVariant } from "@/components/ui/BrowserMock";
import { parseJson } from "@/lib/utils";

export type Props = { params: Promise<{ slug: string }> };

function variantFor(type: string): MockVariant {
  if (type.includes("فروش")) return "shop";
  if (type.includes("شرکت")) return "corp";
  if (type.includes("شخصی") || type.includes("رزومه")) return "personal";
  if (type.includes("خبر") || type.includes("مجله") || type.includes("وبلاگ")) return "blog";
  if (type.includes("داشبورد") || type.includes("پنل")) return "dash";
  return "landing";
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await db.portfolio.findFirst({
    where: { slug, published: true },
    select: { title: true, summary: true },
  });
  if (!p) return { title: "پروژه پیدا نشد" };
  return { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary } };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await db.portfolio.findFirst({ where: { slug, published: true } });
  if (!project) notFound();

  const techs = parseJson<string[]>(project.techs, []);
  const highlights = parseJson<string[]>(project.highlights, []);

  const story = [
    { icon: Target, label: "مشکل", text: project.storyProblem },
    { icon: Lightbulb, label: "ایده", text: project.storyIdea },
    { icon: Wrench, label: "راه‌حل", text: project.storySolution },
    { icon: TrendingUp, label: "نتیجه", text: project.storyResult },
  ].filter((s) => s.text && s.text.trim());

  const others = await db.portfolio.findMany({
    where: { published: true, slug: { not: slug } },
    orderBy: { createdAt: "desc" },
    take: 3,
    select: { slug: true, title: true, type: true },
  });

  return (
    <>
      <PageHeader
        eyebrow={project.type}
        title={project.title}
        desc={project.summary}
        crumbs={[
          { href: "/", label: "خانه" },
          { href: "/portfolio", label: "نمونه‌کارها" },
          { label: project.title },
        ]}
        dark
      >
        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent"
            >
              مشاهدهٔ نسخهٔ زنده
              <ExternalLink size={15} aria-hidden />
            </a>
          )}
          <Link href="/order" className="btn border border-ivory/30 bg-transparent text-ivory hover:bg-ivory/10">
            سفارش پروژهٔ مشابه
            <ArrowLeft size={16} aria-hidden />
          </Link>
        </div>
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-x grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8">
            {story.length > 0 && (
              <div className="space-y-5">
                {story.map((s, i) => (
                  <article
                    key={s.label}
                    className="reveal cut-card p-6 md:p-7"
                    style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                  >
                    <h2 className="mb-3 flex items-center gap-2.5 text-lg font-black">
                      <span className="grid size-9 place-items-center rounded-xl bg-teal/12 text-teal-deep">
                        <s.icon size={18} aria-hidden />
                      </span>
                      {s.label}
                    </h2>
                    <p className="whitespace-pre-line text-[15px] leading-9 text-ink-soft">{s.text}</p>
                  </article>
                ))}
              </div>
            )}

            {highlights.length > 0 && (
              <article className="cut-card p-6 md:p-7">
                <h2 className="mb-4 text-lg font-black">نکات برجسته</h2>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-ivory/40 px-3.5 py-2.5 text-[14px] font-bold text-ink-soft"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>

          <aside className="space-y-5">
            <div className="cut-card overflow-hidden !p-4">
              <BrowserMock variant={variantFor(project.type)} url={`${project.slug}.example`} />
            </div>

            <div className="cut-card p-6">
              <h2 className="mb-3 text-[15px] font-black">تکنولوژی‌ها</h2>
              {techs.length > 0 ? (
                <ul className="flex flex-wrap gap-2">
                  {techs.map((t) => (
                    <li key={t} className="rounded-lg border border-line bg-ivory/40 px-2.5 py-1 text-[12.5px] font-bold text-ink-soft">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-[13.5px] text-muted">ثبت نشده</p>
              )}
            </div>

            {others.length > 0 && (
              <div className="cut-card p-6">
                <h2 className="mb-3 text-[15px] font-black">پروژه‌های دیگر</h2>
                <ul className="divide-y divide-line">
                  {others.map((o) => (
                    <li key={o.slug} className="py-2.5">
                      <Link href={`/portfolio/${o.slug}`} className="group flex items-center justify-between gap-2">
                        <span className="text-[14px] font-bold transition group-hover:text-teal">{o.title}</span>
                        <span className="shrink-0 text-[12px] text-muted">{o.type}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
}
