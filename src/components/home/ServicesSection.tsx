// بخش خدمات — کارت‌های اختصاصی با آیکون و جزئیات از دیتابیس
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIcon } from "@/lib/icons";
import { parseJson } from "@/lib/utils";
import { EmptyState } from "@/components/ui/EmptyState";
import { Layers } from "lucide-react";

type Service = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  priceLabel: string | null;
  icon: string | null;
  features: string;
};

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section className="relative py-16 md:py-24" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading
          eyebrow="خدمات ما"
          title={
            <>
              برای هر نوع کسب‌وکار، یک <span className="relative inline-block">
                راه‌حل اختصاصی
                <span className="absolute inset-x-0 -bottom-1.5 h-2.5 -rotate-1 bg-teal/40" aria-hidden />
              </span>
            </>
          }
          desc="از فروشگاه ساده تا سامانه‌ای با منطق اختصاصی — همه با طراحی مخصوص خودتان، نه قالب تکراری."
        />

        {services.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="خدمات هنوز ثبت نشده‌اند"
            desc="به‌زودی فهرست خدمات در این بخش نمایش داده می‌شود."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = getIcon(service.icon);
              const features = parseJson<string[]>(service.features, []);
              return (
                <article
                  key={service.id}
                  className="cut-card reveal group flex flex-col p-6"
                  style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-ink text-teal transition-colors duration-300 group-hover:bg-teal group-hover:text-ink">
                      <Icon size={22} aria-hidden />
                    </span>
                    {service.priceLabel && (
                      <span className="rounded-full bg-teal/12 px-3 py-1 text-[12px] font-black text-teal-deep">
                        {service.priceLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-black">{service.title}</h3>
                  <p className="mt-2 flex-1 text-[14px] leading-7 text-muted">{service.summary}</p>

                  {features.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-center gap-2 text-[13px] text-ink-soft">
                          <span className="size-1.5 rounded-full bg-coral" aria-hidden />
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 self-start border-b-2 border-transparent pb-0.5 text-[14px] font-black transition group-hover:border-teal"
                  >
                    مشاهده جزئیات
                    <ArrowLeft size={15} aria-hidden className="transition-transform group-hover:-translate-x-1" />
                  </Link>
                </article>
              );
            })}
          </div>
        )}

        <div className="reveal mt-9 text-center">
          <Link href="/services" className="btn btn-ghost">
            همهٔ خدمات و مقایسهٔ آن‌ها
            <ArrowLeft size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
