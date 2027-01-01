// صفحهٔ تماس با ما
import type { Metadata } from "next";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "برای پرسش دربارهٔ سفارش طراحی سایت، قیمت یا همکاری با ما در تماس باشید؛ فرم تماس واقعاً ثبت و پاسخ داده می‌شود.",
};

export default async function ContactPage() {
  const settings = await db.siteSettings.findFirst({
    select: {
      contactEmail: true,
      contactPhone: true,
      address: true,
      workingHours: true,
      instagram: true,
      telegram: true,
      whatsapp: true,
    },
  });

  return (
    <>
      <PageHeader
        eyebrow="تماس"
        title="حرف بزنیم"
        desc="سوال، ایده یا ابهامی داری؟ پیام بده؛ معمولاً همان روز پاسخ می‌دهیم."
        crumbs={[{ href: "/", label: "خانه" }, { label: "تماس با ما" }]}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-x">
          <ContactForm {...settings} />
        </div>
      </section>
    </>
  );
}
