// صفحهٔ سفارش — فرم ۶ مرحله‌ای
import type { Metadata } from "next";
import { db } from "@/server/db";
import { getSessionUser } from "@/server/auth";
import { PageHeader } from "@/components/ui/PageHeader";
import { OrderWizard } from "@/components/order/OrderWizard";

export const metadata: Metadata = {
  title: "سفارش طراحی سایت",
  description:
    "فرم ۶ مرحله‌ای سفارش طراحی وب: اطلاعات تماس، نوع سایت، امکانات، سبک طراحی، بودجه و بررسی نهایی — با کد پیگیری آنی.",
};

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const [{ type }, user, settings] = await Promise.all([
    searchParams,
    getSessionUser(),
    db.siteSettings.findFirst({
      select: { capacityLabel: true, capacityNote: true },
    }),
  ]);

  let prefill: { name?: string; email?: string; phone?: string } | undefined;
  if (user) {
    const full = await db.user.findUnique({
      where: { id: user.id },
      select: { name: true, email: true, phone: true },
    });
    prefill = { name: full?.name, email: full?.email, phone: full?.phone ?? undefined };
  }

  const activeCount = await db.order.count({
    where: { archived: false, status: { notIn: ["CANCELLED", "DELIVERED"] } },
  });

  return (
    <>
      <PageHeader
        eyebrow="ثبت سفارش"
        title="سفارش طراحی سایت"
        desc="۶ مرحلهٔ کوتاه؛ در پایان کد پیگیری می‌گیری و همه‌چیز را از پنل کاربری پیگیری می‌کنی."
        crumbs={[{ href: "/", label: "خانه" }, { label: "سفارش" }]}
      >
        {(settings?.capacityLabel || settings?.capacityNote) && (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/80 px-4 py-3 text-[13.5px]">
            <span className="inline-flex items-center gap-2 font-black text-teal-deep">
              <span className="size-2 rounded-full bg-teal" aria-hidden />
              {settings?.capacityLabel || "ظرفیت سفارش"}
            </span>
            <span className="text-muted">
              سفارش‌های فعال فعلی:{" "}
              <b className="text-ink">{new Intl.NumberFormat("fa-IR").format(activeCount)}</b>
            </span>
            {settings?.capacityNote && <span className="text-muted">— {settings.capacityNote}</span>}
          </div>
        )}
      </PageHeader>

      <section className="pb-16 md:pb-24">
        <div className="container-x max-w-3xl">
          <OrderWizard presetType={type} prefill={prefill} />
        </div>
      </section>
    </>
  );
}
