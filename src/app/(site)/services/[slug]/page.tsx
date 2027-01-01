// جزئیات یک خدمت — توضیح کامل، امکانات، مقایسه با سایر خدمات
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Layers } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { getIcon } from "@/lib/icons";
import { parseJson } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await db.service.findFirst({
    where: { slug, published: true },
    select: { title: true, summary: true },
  });
  if (!service) return { title: "خدمت پیدا نشد" };
  return {
    title: service.title,
    description: service.summary,
    openGraph: { title: service.title, description: service.summary },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await db.service.findFirst({
    where: { slug, published: true },
  });
  if (!service) notFound();

  const features = parseJson<string[]>(service.features, []);
  const Icon = getIcon(service.icon);

  const others = await db.service.findMany({
    where: { published: true, slug: { not: slug } },
    orderBy: { sortOrder: "asc" },
    select: { slug: true, title: true, priceLabel: true },
  });

  return (
    <>
      <PageHeader
        eyebrow="خدمات"
        title={service.title}
        desc={service.summary}
        crumbs={[
          { href: "/", label: "خانه" },
          { href: "/services", label: "خدمات" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/order?type=${encodeURIComponent(service.title)}`} className="btn btn-primary">
            سفارش این خدمت
            <ArrowLeft size={16} aria-hidden />
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            پرسیدن سؤال دربارهٔ این خدمت
          </Link>
        </div>
      </PageHeader>

      <section className="pb-16 md:pb-24">
        <div className="container-x grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          {/* ستون اصلی */}
          <div className="space-y-8">
            <article className="cut-card p-6 md:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-teal">
                  <Icon size={22} aria-hidden />
                </span>
                <div>
                  <h2 className="text-lg font-black">دربارهٔ این خدمت</h2>
                  {service.priceLabel && (
                    <span className="text-[13px] font-bold text-teal-deep">{service.priceLabel}</span>
                  )}
                </div>
              </div>
              <p className="whitespace-pre-line text-[15px] leading-9 text-ink-soft">
                {service.description}
              </p>
            </article>

            {features.length > 0 && (
              <article className="cut-card p-6 md:p-8">
                <h2 className="mb-4 flex items-center gap-2 text-lg font-black">
                  <CheckCircle2 size={19} className="text-teal" aria-hidden />
                  چه چیزهایی شامل می‌شود
                </h2>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2.5 rounded-xl border border-line bg-ivory/40 px-3.5 py-2.5 text-[14px] font-bold text-ink-soft"
                    >
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal/20 text-[11px] text-teal-deep" aria-hidden>
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          </div>

          {/* ستون کناری — مقایسه */}
          <aside className="space-y-5">
            <div className="cut-card sticky top-24 p-6">
              <h2 className="mb-4 flex items-center gap-2 text-[15px] font-black">
                <Layers size={17} className="text-coral" aria-hidden />
                مقایسه با سایر خدمات
              </h2>
              <ul className="divide-y divide-line">
                <li className="flex items-center justify-between gap-3 py-3">
                  <span className="text-[14px] font-black text-teal-deep">{service.title}</span>
                  <span className="shrink-0 text-[12.5px] font-bold text-muted">
                    {service.priceLabel || "—"}
                  </span>
                </li>
                {others.map((o) => (
                  <li key={o.slug} className="flex items-center justify-between gap-3 py-3">
                    <Link
                      href={`/services/${o.slug}`}
                      className="text-[14px] font-bold transition hover:text-teal"
                    >
                      {o.title}
                    </Link>
                    <span className="shrink-0 text-[12.5px] text-muted">{o.priceLabel || "—"}</span>
                  </li>
                ))}
              </ul>
              <Link href="/services" className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-black">
                بازگشت به فهرست خدمات
                <ArrowLeft size={14} aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
