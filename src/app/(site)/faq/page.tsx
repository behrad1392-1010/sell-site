// صفحهٔ سؤالات متداول — همهٔ سؤالات تفکیک‌شده
import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, MessageCircle } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "سؤالات متداول",
  description:
    "پاسخ سؤالات رایج دربارهٔ فرآیند سفارش طراحی سایت، قیمت، زمان‌بندی، پرداخت، پشتیبانی و مالکیت کدها.",
};

export default async function FaqPage() {
  const faqs = await db.faq.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    select: { id: true, question: true, answer: true },
  });

  return (
    <>
      <PageHeader
        eyebrow="سؤالات متداول"
        title="هر چه بیشتر بدانی، راحت‌تر تصمیم می‌گیری"
        desc="جمع‌بندی پرتکرارترین سؤالات دربارهٔ سفارش، قیمت و اجرای پروژه."
        crumbs={[{ href: "/", label: "خانه" }, { label: "سؤالات متداول" }]}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-x max-w-3xl">
          {faqs.length === 0 ? (
            <EmptyState
              icon={HelpCircle}
              title="سؤالی ثبت نشده"
              desc="به‌زودی سؤالات پرتکرار در این صفحه قرار می‌گیرد."
            />
          ) : (
            <div className="reveal">
              <Accordion items={faqs} defaultOpen={0} />
            </div>
          )}

          <div className="reveal mt-10 rounded-3xl border border-line bg-teal/8 p-6 text-center">
            <h2 className="text-lg font-black">سؤالت اینجا نبود؟</h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] leading-7 text-muted">
              مستقیم پیام بده؛ معمولاً همان روز پاسخ می‌دهیم.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn btn-primary">
                <MessageCircle size={16} aria-hidden /> تماس با ما
              </Link>
              <Link href="/order" className="btn btn-ghost">
                ثبت سفارش
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
