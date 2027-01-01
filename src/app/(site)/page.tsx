// صفحهٔ اصلی — ۷ بخش اصلی طبق پروژه
// همهٔ داده‌ها از دیتابیس می‌آیند؛ رندر سمت سرور در هر درخواست
import { db } from "@/server/db";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PortfolioSection } from "@/components/home/PortfolioSection";
import { WhyUs } from "@/components/home/WhyUs";
import { StepsTimeline } from "@/components/home/StepsTimeline";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ClosingCTA } from "@/components/home/ClosingCTA";

export default async function HomePage() {
  const [settings, services, portfolio, reviews, faqs] = await Promise.all([
    db.siteSettings.findFirst(),
    db.service.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        priceLabel: true,
        icon: true,
        features: true,
      },
    }),
    db.portfolio.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 5,
      select: {
        id: true,
        slug: true,
        title: true,
        type: true,
        summary: true,
        techs: true,
        liveUrl: true,
      },
    }),
    db.review.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      take: 6,
      select: {
        id: true,
        rating: true,
        text: true,
        name: true,
        createdAt: true,
      },
    }),
    db.faq.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      take: 5,
      select: { id: true, question: true, answer: true },
    }),
  ]);

  return (
    <>
      <Hero
        badge={settings?.heroBadge ?? ""}
        title={settings?.heroTitle ?? "ایده‌ات را به یک تجربهٔ دیجیتال واقعی تبدیل کن"}
        subtitle={
          settings?.heroSubtitle ??
          "طراحی اختصاصی وب‌سایت فروشگاهی، شرکتی و شخصی — با پیگیری شفاف."
        }
      />
      <ServicesSection services={services} />
      <PortfolioSection items={portfolio} />
      <WhyUs />
      <StepsTimeline />
      <TestimonialsSection items={reviews} />
      <FaqSection items={faqs} />
      <ClosingCTA />
    </>
  );
}
