// نظرات مشتریان — فقط نظرات تأییدشده از دیتابیس (هیچ دادهٔ ساختگی نمایش داده نمی‌شود)
import Link from "next/link";
import { ArrowLeft, Quote, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { Stars } from "@/components/ui/Stars";

type ReviewItem = {
  id: string;
  rating: number;
  text: string;
  name: string;
  createdAt: Date;
};

export function TestimonialsSection({ items }: { items: ReviewItem[] }) {
  return (
    <section className="relative py-16 md:py-24" aria-labelledby="reviews-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="نظر مشتریان"
          title="چیزی که بعد از تحویل پروژه می‌شنویم"
          desc="اینجا فقط نظرات تأییدشدهٔ واقعی مشتریان نمایش داده می‌شود."
        />

        {items.length === 0 ? (
          <EmptyState
            icon={MessageCircle}
            title="هنوز نظر تأییدشده‌ای ثبت نشده"
            desc="پس از تحویل پروژه‌ها، نظرات واقعی مشتریان با تأیید مدیر همین‌جا منتشر می‌شود."
            action={
              <Link href="/order" className="btn btn-primary mt-2">
                اولین پروژه را شروع کن
              </Link>
            }
          />
        ) : (
          <>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((r, i) => (
                <figure
                  key={r.id}
                  className="reveal cut-card relative flex flex-col p-6"
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                >
                  <Quote
                    size={30}
                    aria-hidden
                    className="absolute left-5 top-5 text-teal/15"
                    strokeWidth={2}
                  />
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
                    <span>
                      <span className="block text-[14px] font-black">{r.name}</span>
                      <time
                        dateTime={r.createdAt.toISOString()}
                        className="text-[12px] text-muted"
                      >
                        {new Intl.DateTimeFormat("fa-IR", {
                          year: "numeric",
                          month: "long",
                        }).format(r.createdAt)}
                      </time>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="reveal mt-9 text-center">
              <Link href="/reviews" className="btn btn-ghost">
                مشاهدهٔ همهٔ نظرات
                <ArrowLeft size={16} aria-hidden />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
