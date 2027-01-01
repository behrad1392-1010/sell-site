"use client";

// هدر سایت: چسبان، با افکت شفافیت هنگام اسکرول + منوی موبایل انیمیشنی
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowLeft, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, type NavItem } from "@/lib/nav";

export type { NavItem };
export { NAV_ITEMS };

type Props = {
  brand: string;
  user: { name: string; role: string } | null;
};

export function Header({ brand, user }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // با عوض شدن مسیر، منو بسته شود
  useEffect(() => setOpen(false), [pathname]);

  // قفل اسکرول بدن هنگام باز بودن منو
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const accountHref = user?.role === "ADMIN" ? "/admin" : "/account";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-line/80 bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_rgb(23_25_35/0.04)]"
          : "border-b border-transparent bg-ivory/0"
      )}
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        {/* لوگو */}
        <Link href="/" className="group flex items-center gap-2.5" aria-label="صفحه اصلی">
          <span className="grid size-9 place-items-center rounded-xl bg-ink text-teal transition-transform duration-300 group-hover:rotate-12">
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden>
              <circle cx="12" cy="12" r="3.2" fill="currentColor" />
              <ellipse cx="12" cy="12" rx="9.5" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(35 12 12)" />
              <ellipse cx="12" cy="12" rx="9.5" ry="4" fill="none" stroke="currentColor" strokeWidth="1.4" transform="rotate(-35 12 12)" />
            </svg>
          </span>
          <span className="text-[17px] font-black tracking-tight">{brand}</span>
        </Link>

        {/* ناوبری دسکتاپ */}
        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[14.5px] font-bold transition",
                  active
                    ? "bg-ink text-ivory"
                    : "text-ink-soft hover:bg-ink/6 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* اکشن‌ها */}
        <div className="flex items-center gap-2">
          {user ? (
            <Link
              href={accountHref}
              className="hidden rounded-full border border-line px-4 py-2 text-[14px] font-bold transition hover:border-ink sm:inline-flex"
            >
              {user.role === "ADMIN" ? "پنل مدیریت" : `حساب ${user.name}`}
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[14px] font-bold transition hover:border-ink sm:inline-flex"
            >
              <LogIn size={15} aria-hidden /> ورود
            </Link>
          )}
          <Link href="/order" className="btn btn-primary !px-5 !py-2.5 text-[14px]">
            سفارش طراحی سایت
          </Link>

          {/* دکمه منوی موبایل */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="باز کردن منو"
            className="grid size-10 place-items-center rounded-xl border border-line lg:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* منوی موبایل */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="منو"
              className="absolute inset-y-0 right-0 flex w-[min(86vw,22rem)] flex-col bg-ivory shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <span className="text-lg font-black">{brand}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="بستن منو"
                  className="grid size-10 place-items-center rounded-xl border border-line"
                >
                  <X size={19} />
                </button>
              </div>

              <nav className="flex flex-col gap-1 p-4" aria-label="منوی موبایل">
                {NAV_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 text-[16px] font-bold transition",
                        pathname === item.href ? "bg-ink text-ivory" : "hover:bg-ink/6"
                      )}
                    >
                      {item.label}
                      <ArrowLeft size={16} className="opacity-40" aria-hidden />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-2 border-t border-line p-4">
                <Link
                  href={user ? accountHref : "/auth/login"}
                  className="btn btn-ghost w-full"
                >
                  {user ? (user.role === "ADMIN" ? "پنل مدیریت" : "حساب کاربری") : "ورود / ثبت‌نام"}
                </Link>
                <Link href="/order" className="btn btn-primary w-full">
                  ثبت سفارش
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
