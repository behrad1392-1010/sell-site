// فهرست سفارش‌های کاربر — با فیلتر وضعیت و جست‌وجو
import Link from "next/link";
import { ClipboardList, ArrowLeft, Plus } from "lucide-react";
import { db } from "@/server/db";
import { getSessionUser } from "@/server/auth";
import { StatusBadge } from "@/components/order/StatusTimeline";
import { EmptyState } from "@/components/ui/EmptyState";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "active", label: "در حال انجام" },
  { key: "done", label: "تحویل‌شده" },
  { key: "all", label: "همه" },
] as const;

export default async function AccountOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; q?: string }>;
}) {
  const user = await getSessionUser();
  if (!user) return null;

  const { filter = "active", q = "" } = await searchParams;

  const orders = await db.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      code: true,
      siteType: true,
      designStyle: true,
      status: true,
      createdAt: true,
      price: true,
      archived: true,
    },
  });

  const needle = q.trim().toLowerCase();
  const filtered = orders.filter((o) => {
    const byFilter =
      filter === "all"
        ? true
        : filter === "done"
          ? o.status === "DELIVERED" || o.status === "CANCELLED"
          : o.status !== "DELIVERED" && o.status !== "CANCELLED";
    const byQuery =
      !needle ||
      o.code.toLowerCase().includes(needle) ||
      o.siteType.includes(needle);
    return byFilter && byQuery;
  });

  return (
    <div className="space-y-5">
      {/* ابزارها */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-2" role="navigation" aria-label="فیلتر سفارش‌ها">
          {FILTERS.map((f) => (
            <Link
              key={f.key}
              href={f.key === "active" ? "/account/orders" : `/account/orders?filter=${f.key}`}
              aria-current={filter === f.key ? "page" : undefined}
              className={cn(
                "rounded-full border px-4 py-1.5 text-[13px] font-black transition",
                filter === f.key
                  ? "border-ink bg-ink text-ivory"
                  : "border-line bg-white text-ink-soft hover:border-ink/40"
              )}
            >
              {f.label}
            </Link>
          ))}
        </div>

        <form method="GET" action="/account/orders" className="mr-auto flex gap-2">
          {filter !== "active" && <input type="hidden" name="filter" value={filter} />}
          <input
            name="q"
            defaultValue={q}
            placeholder="جست‌وجو با کد یا نوع سایت…"
            className="field !w-56 !py-2 text-[13.5px]"
            aria-label="جست‌وجوی سفارش"
          />
          <button type="submit" className="btn btn-ghost !py-2 text-[13px]">جست‌وجو</button>
        </form>

        <Link href="/order" className="btn btn-primary !py-2.5 text-[13.5px]">
          <Plus size={15} aria-hidden /> سفارش جدید
        </Link>
      </div>

      {/* لیست */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={ClipboardList}
          title={orders.length === 0 ? "هنوز سفارشی نداری" : "سفارشی با این فیلتر پیدا نشد"}
          desc={
            orders.length === 0
              ? "اولین درخواستت را ثبت کن تا کد پیگیری بگیری."
              : "فیلتر یا عبارت جست‌وجو را عوض کن."
          }
          action={
            orders.length === 0 ? (
              <Link href="/order" className="btn btn-primary mt-2">
                ثبت سفارش <ArrowLeft size={16} aria-hidden />
              </Link>
            ) : undefined
          }
        />
      ) : (
        <ul className="space-y-3">
          {filtered.map((o) => (
            <li key={o.id}>
              <Link
                href={`/account/orders/${o.id}`}
                className="group flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl border border-line bg-white px-5 py-4 transition hover:border-teal/70 hover:shadow-[var(--shadow-card)]"
              >
                <code dir="ltr" className="rounded-lg border border-line bg-ivory/50 px-2.5 py-1 text-[13px] font-black tracking-wide">
                  {o.code}
                </code>
                <span className="text-[14.5px] font-black">{o.siteType}</span>
                <span className="text-[12.5px] text-muted">
                  سبک {o.designStyle} ·{" "}
                  {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(o.createdAt)}
                </span>
                {o.price != null && (
                  <span className="text-[13px] font-black text-teal-deep">
                    {new Intl.NumberFormat("fa-IR").format(o.price)} تومان
                  </span>
                )}
                <span className="mr-auto flex items-center gap-3">
                  <StatusBadge status={o.status} size="sm" />
                  <ArrowLeft
                    size={15}
                    className="text-muted transition group-hover:-translate-x-1 group-hover:text-ink"
                    aria-hidden
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
