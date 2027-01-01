// پوستهٔ عمومی سایت: هدر + محتوا + فوتر
// داده‌ها از دیتابیس و کوکی می‌آیند → رندر سمت سرور در هر درخواست
export const dynamic = "force-dynamic";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { RevealInit } from "@/components/motion/RevealInit";
import { getSessionUser } from "@/server/auth";
import { db } from "@/server/db";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, settings] = await Promise.all([
    getSessionUser(),
    db.siteSettings.findFirst({ select: { brandName: true } }).catch(() => null),
  ]);

  return (
    <>
      <Header
        brand={settings?.brandName || "استودیو طراحی وب"}
        user={user ? { name: user.name, role: user.role } : null}
      />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <RevealInit />
    </>
  );
}
