import type { Metadata } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/providers/ToastProvider";

const DEFAULT_TITLE = "استودیو طراحی وب | سفارش طراحی سایت اختصاصی";
const DEFAULT_DESC =
  "طراحی و ساخت سایت فروشگاهی، شرکتی، شخصی و آموزشی با تجربه کاربری حرفه‌ای؛ ثبت سفارش آنلاین و پیگیری شفاف پروژه.";

export const metadata: Metadata = {
  title: {
    default: DEFAULT_TITLE,
    template: "%s | استودیو طراحی وب",
  },
  description: DEFAULT_DESC,
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "استودیو طراحی وب",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
