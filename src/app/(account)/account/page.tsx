// داشبورد کاربری — خلاصهٔ سفارش‌ها، سفارش فعال، اعلان‌ها
import Link from "next/link";
import {
  ClipboardList,
  PlusCircle,
  Search,
  ArrowLeft,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { db } from "@/server/db";
import { getSessionUser } from "@/server/auth";
import { StatusBadge } from "@/components/order/StatusTimeline";
import { EmptyState } from "@/components/ui/EmptyState";

export default async function AccountDashboard() {
  const user = await getSessionUser();
  if (!user) return null;

  const [orders, notifications, unreadMsgs] = await Promise.all([
    db.order.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        code: true,
        siteType: true,
        status: true,
        createdAt: true,
        price: true,
      },
    }),
    db.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    db.orderMessage.count({
      where: { senderRole: "ADMIN", readAt: null, order: { userId: user.id } },
    }),
  ]);

  const active = orders.filter(
    (o) => o.status !== "DELIVERED" && o.status !== "CANCELLED"
  );
  const done = orders.filter(
    (o) => o.status === "DELIVERED" || o.status === "CANCELLED"
  );

  const stats = [
    { label: "کل سفارش‌ها", value: orders.length, icon: ClipboardList },
    { label: "در حال انجام", value: active.length, icon: PlusCircle },
    { label: "تحویل‌شده", value: done.length, icon: CheckCircle2 },
    { label: "پیام‌های خوانده‌نشده", value: unreadMsgs, icon: Bell },
  ];

  return (
    <div className="space-y-6">
      {/* آمار */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="cut-card p-5">
            <span className="grid size-9 place-items-center rounded-xl bg-teal/12 text-teal-deep">
              <s.icon size={17} aria-hidden />
            </span>
            <div className="mt-3 text-2xl font-black">
              {new Intl.NumberFormat("fa-IR").format(s.value)}
            </div>
            <div className="mt-1 text-[13px] font-bold text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* سفارش فعال اخیر */}
      <section className="cut-card p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-black">آخرین سفارش‌ها</h2>
          <Link href="/account/orders" className="inline-flex items-center gap-1.5 text-[13.5px] font-black underline decoration-teal decoration-2 underline-offset-4">
            همه <ArrowLeft size={14} aria-hidden />
          </Link>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            title="هنوز سفارشی ثبت نکرده‌ای"
            desc="با فرم چندمرحله‌ای، اولین درخواستت را ثبت کن و کد پیگیری بگیر."
            action={
              <Link href="/order" className="btn btn-primary mt-2">
                ثبت سفارش جدید
                <ArrowLeft size={16} aria-hidden />
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-line">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id}>
                <Link
                  href={`/account/orders/${o.id}`}
                  className="group flex flex-wrap items-center gap-3 py-3.5 transition"
                >
                  <code dir="ltr" className="rounded-lg border border-line bg-ivory/50 px-2 py-1 text-[12.5px] font-black">
                    {o.code}
                  </code>
                  <span className="text-[14px] font-black">{o.siteType}</span>
                  <span className="text-[12.5px] text-muted">
                    {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(o.createdAt)}
                  </span>
                  <span className="mr-auto flex items-center gap-3">
                    <StatusBadge status={o.status} size="sm" />
                    <ArrowLeft size={15} className="text-muted transition group-hover:-translate-x-1 group-hover:text-ink" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* اعلان‌ها */}
        <section className="cut-card p-5 sm:p-6">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-black">
            <Bell size={17} className="text-coral" aria-hidden /> آخرین اعلان‌ها
          </h2>
          {notifications.length === 0 ? (
            <p className="text-[13.5px] leading-7 text-muted">فعلاً اعلانی نداری.</p>
          ) : (
            <ul className="space-y-3">
              {notifications.map((n) => (
                <li key={n.id} className="rounded-xl border border-line bg-ivory/40 px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] font-black">{n.title}</span>
                    <span className="text-[11.5px] text-muted">
                      {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-7 text-muted">{n.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* اکشن‌ها */}
        <section className="cut-card flex flex-col gap-3 p-5 sm:p-6">
          <h2 className="mb-1 text-lg font-black">سریع شروع کن</h2>
          <Link href="/order" className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-teal">
            <span>
              <span className="block text-[14.5px] font-black">سفارش جدید</span>
              <span className="text-[12.5px] text-muted">فرم ۶ مرحله‌ای با کد پیگیری</span>
            </span>
            <ArrowLeft size={16} className="transition group-hover:-translate-x-1" aria-hidden />
          </Link>
          <Link href="/track" className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-teal">
            <span>
              <span className="block text-[14.5px] font-black">پیگیری با کد</span>
              <span className="text-[12.5px] text-muted">بدون ورود به حساب</span>
            </span>
            <Search size={16} className="text-muted transition group-hover:text-ink" aria-hidden />
          </Link>
          <Link href="/account/settings" className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-4 transition hover:border-teal">
            <span>
              <span className="block text-[14.5px] font-black">تنظیمات حساب</span>
              <span className="text-[12.5px] text-muted">نام، شماره و رمز عبور</span>
            </span>
            <ArrowLeft size={16} className="transition group-hover:-translate-x-1" aria-hidden />
          </Link>
        </section>
      </div>
    </div>
  );
}
