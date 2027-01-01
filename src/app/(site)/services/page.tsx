// صفحهٔ خدمات — فهرست + امکان مقایسهٔ سریع
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { getIcon } from "@/lib/icons";
import { parseJson } from "@/lib/utils";

export const metadata: Metadata = {
  title: "خدمات طراحی سایت",
  description:
    "فهرست خدمات طراحی وب: فروشگاهی، شرکتی، شخصی، آموزشی، داشبورد و پروژه‌های اختصاصی — با امکان مقایسه و مشاهدهٔ جزئیات.",
};

export default async function ServicesPage() {
  const services = await db.service.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  return (
    <>
      <PageHeader
        eyebrow="خدمات"
        title="هر پروژه، یک راه‌حل اختصاصی"
        desc="خدمات زیر را می‌توانی به‌تنهایی سفارش بدهی یا با هم ترکیب کنی؛ قیمت نهایی پس از بررسی نیازها مشخص می‌شود."
        crumbs={[{ href: "/", label: "خانه" }, { label: "خدمات" }]}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-x">
          {services.length === 0 ? (
            <EmptyState
              icon={Layers}
              title="خدمتی ثبت نشده"
              desc="به‌زودی فهرست خدمات در این صفحه قرار می‌گیرد."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {services.map((s, i) => {
                const Icon = getIcon(s.icon);
                const features = parseJson<string[]>(s.features, []);
                return (
                  <article
                    key={s.id}
                    className="reveal cut-card flex flex-col p-6 md:p-7"
                    style={{ "--reveal-delay": `${i * 60}ms` } as React.CSSProperties}
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-ink text-teal">
                        <Icon size={24} aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h2 className="text-lg font-black md:text-xl">{s.title}</h2>
                          {s.priceLabel && (
                            <span className="rounded-full bg-teal/12 px-3 py-1 text-[12px] font-black text-teal-deep">
                              {s.priceLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[14px] leading-7 text-muted">{s.summary}</p>
                      </div>
                    </div>

                    {features.length > 0 && (
                      <ul className="mt-4 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                        {features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-[13px] text-ink-soft">
                            <span className="size-1.5 shrink-0 rounded-full bg-coral" aria-hidden />
                            {f}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex items-center gap-4 border-t border-line pt-4">
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-center gap-1.5 text-[14px] font-black underline decoration-teal decoration-2 underline-offset-4"
                      >
                        جزئیات و شرایط
                        <ArrowLeft size={15} aria-hidden />
                      </Link>
                      <Link
                        href={`/order?type=${encodeURIComponent(s.title)}`}
                        className="inline-flex items-center gap-1.5 text-[14px] font-bold text-muted transition hover:text-ink"
                      >
                        سفارش این خدمت
                        <ArrowLeft size={14} aria-hidden />
                      </Link>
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
