// صفحهٔ نظرات — فقط نظرات تأییدشده؛ بدون هیچ دادهٔ ساختگی
import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState } from "@/components/ui/EmptyState";
import { Stars } from "@/components/ui/Stars";

export const metadata: Metadata = {
  title: "نظرات مشتریان",
  description:
    "نظرات تأییدشدهٔ مشتریان دربارهٔ فرآیند سفارش، کیفیت طراحی و پشتیبانی پروژه‌ها.",
};

const PAGE_SIZE = 9;

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const pageNum = Math.max(1, Number(page) || 1);

  const [total, items] = await Promise.all([
    db.review.count({ where: { status: "APPROVED" } }),
    db.review.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      skip: (pageNum - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      select: {
        id: true,
        rating: true,
        text: true,
        name: true,
        projectTitle: true,
        createdAt: true,
      },
    }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <>
      <PageHeader
        eyebrow="نظرات"
        title="نظر واقعی مشتریان، بدون فیلتر تبلیغاتی"
        desc="فقط نظراتی که خود مشتری ثبت کرده و مدیر تأیید کرده باشد اینجا نمایش داده می‌شود."
        crumbs={[{ href: "/", label: "خانه" }, { label: "نظرات" }]}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-x">
          {items.length === 0 ? (
            <EmptyState
              icon={MessageCircle}
              title="هنوز نظر تأییدشده‌ای ثبت نشده"
              desc="پس از تحویل پروژه‌ها، نظرات مشتریان با تأیید مدیر در این صفحه منتشر می‌شود."
              action={
                <Link href="/order" className="btn btn-primary mt-2">
                  ثبت اولین سفارش
                </Link>
              }
            />
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((r, i) => (
                  <figure
                    key={r.id}
                    className="reveal cut-card flex flex-col p-6"
                    style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as React.CSSProperties}
                  >
                    <Stars value={r.rating} />
                    <blockquote className="mt-4 flex-1 text-[14.5px] leading-8 text-ink-soft">
                      «{r.text}»
                    </blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                      <span
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-[14px] font-black text-teal"
                        aria-hidden
                      >
                        {r.name.trim().charAt(0)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[14px] font-black">{r.name}</span>
                        <span className="block text-[12px] text-muted">
                          {r.projectTitle ? `${r.projectTitle} · ` : ""}
                          <time dateTime={r.createdAt.toISOString()}>
                            {new Intl.DateTimeFormat("fa-IR", { year: "numeric", month: "long" }).format(r.createdAt)}
                          </time>
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {totalPages > 1 && (
                <nav className="mt-10 flex items-center justify-center gap-2" aria-label="صفحه‌بندی نظرات">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <Link
                      key={n}
                      href={n === 1 ? "/reviews" : `/reviews?page=${n}`}
                      aria-current={n === pageNum ? "page" : undefined}
                      className={`grid size-10 place-items-center rounded-xl border text-[14px] font-black transition ${
                        n === pageNum
                          ? "border-ink bg-ink text-ivory"
                          : "border-line bg-white text-ink-soft hover:border-ink/40"
                      }`}
                    >
                      {new Intl.NumberFormat("fa-IR").format(n)}
                    </Link>
                  ))}
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
