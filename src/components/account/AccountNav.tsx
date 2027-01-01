"use client";

// ناوبری پنل کاربری — حالت فعال با usePathname
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Settings,
  PlusCircle,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/account", label: "داشبورد", icon: LayoutDashboard, exact: true },
  { href: "/account/orders", label: "سفارش‌های من", icon: ClipboardList, exact: false },
  { href: "/order", label: "سفارش جدید", icon: PlusCircle, exact: false },
  { href: "/account/settings", label: "تنظیمات حساب", icon: Settings, exact: false },
  { href: "/track", label: "پیگیری با کد", icon: Search, exact: false },
];

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="منوی پنل کاربری" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
      {LINKS.map((l) => {
        const active = l.exact ? pathname === l.href : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-3 text-[14px] font-black transition",
              active ? "bg-ink text-teal" : "text-ink-soft hover:bg-ink/6"
            )}
          >
            <l.icon size={17} aria-hidden className={active ? "text-teal" : "text-muted"} />
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
