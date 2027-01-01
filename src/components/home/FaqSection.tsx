// بخش سؤالات متداول در صفحهٔ اصلی
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { EmptyState } from "@/components/ui/EmptyState";
import { HelpCircle } from "lucide-react";

type FaqItem = { id: string; question: string; answer: string };

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section className="grain relative py-16 md:py-24" aria-labelledby="faq-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="سؤالات متداول"
          title="قبل از سفارش، احتمالاً این‌ها را می‌پرسی"
          desc="اگر جواب سؤالت را اینجا پیدا نکردی، مستقیم بپرس."
        />

        {items.length === 0 ? (
          <EmptyState
            icon={HelpCircle}
            title="سؤالی ثبت نشده"
            desc="به‌زودی پرتکرارترین سؤالات در این بخش قرار می‌گیرد."
          />
        ) : (
          <div className="reveal mx-auto max-w-3xl">
            <Accordion items={items} />
          </div>
        )}

        <div className="reveal mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-[14px] font-black text-ink underline decoration-teal decoration-2 underline-offset-4"
          >
            همهٔ سؤالات
            <ArrowLeft size={15} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
