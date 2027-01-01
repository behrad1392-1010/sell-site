// پیگیری سفارش با کد — بدون نیاز به حساب
import type { Metadata } from "next";
import Link from "next/link";
import { Search, Ticket, ArrowLeft, MessageSquare } from "lucide-react";
import { db } from "@/server/db";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatusBadge, StatusTimeline } from "@/components/order/StatusTimeline";
import { parseJson } from "@/lib/utils";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description:
    "وضعیت پروژهٔ خود را با کد پیگیری ببینید: از ثبت‌شده تا تحویل، همراه با تاریخچهٔ کامل مراحل.",
};

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const clean = (code ?? "").trim().toUpperCase();

  let order = null;
  if (clean) {
    order = await db.order.findUnique({
      where: { code: clean },
      include: {
        history: { orderBy: { createdAt: "asc" } },
        messages: { orderBy: { createdAt: "desc" }, take: 30 },
      },
    });
  }

  return (
    <>
      <PageHeader
        eyebrow="پیگیری"
        title="کد پیگیری‌ات را وارد کن"
        desc="کدی که هنگام ثبت سفارش گرفتی (مثلاً ORD-7K2M9Q) را وارد کن تا وضعیت پروژه را ببینی."
        crumbs={[{ href: "/", label: "خانه" }, { label: "پیگیری سفارش" }]}
      />

      <section className="pb-16 md:pb-24">
        <div className="container-x max-w-3xl">
          {/* فرم جست‌وجو */}
          <form method="GET" action="/track" className="cut-card mb-8 p-5 sm:p-6">
            <label htmlFor="track-code" className="field-label">
              کد پیگیری
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Ticket
                  size={18}
                  aria-hidden
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="track-code"
                  name="code"
                  dir="ltr"
                  defaultValue={clean}
                  placeholder="ORD-XXXXXX"
                  className="field pr-11 text-left font-black tracking-widest"
                />
              </div>
              <button type="submit" className="btn btn-primary sm:w-auto">
                <Search size={16} aria-hidden /> پیگیری
              </button>
            </div>
          </form>

          {/* نتیجه */}
          {!clean && (
            <p className="rounded-2xl border border-dashed border-line bg-white/60 px-5 py-8 text-center text-[14px] leading-8 text-muted">
              کد پیگیری را وارد کن تا وضعیت پروژه نمایش داده شود.
            </p>
          )}

          {clean && !order && (
            <div className="rounded-2xl border border-coral/40 bg-coral/8 px-5 py-8 text-center">
              <p className="text-[15px] font-black text-coral-deep">
                سفارشی با کد «{clean}» پیدا نشد
              </p>
              <p className="mt-2 text-[13.5px] text-muted">
                کد را دوباره بررسی کن؛ کدها با حروف بزرگ نوشته می‌شوند.
              </p>
            </div>
          )}

          {order && (
            <div className="space-y-6">
              <div className="cut-card p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <span className="text-[12.5px] font-bold text-muted">کد پیگیری</span>
                    <code dir="ltr" className="block text-lg font-black tracking-widest">
                      {order.code}
                    </code>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <dl className="mt-4 grid gap-x-6 gap-y-2.5 text-[14px] sm:grid-cols-2">
                  <div className="flex gap-2">
                    <dt className="text-muted">نوع سایت:</dt>
                    <dd className="font-black">{order.siteType}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted">سبک طراحی:</dt>
                    <dd className="font-black">{order.designStyle}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="text-muted">ثبت:</dt>
                    <dd className="font-black">
                      {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(order.createdAt)}
                    </dd>
                  </div>
                  {order.price != null && (
                    <div className="flex gap-2">
                      <dt className="text-muted">قیمت پیشنهادی:</dt>
                      <dd className="font-black text-teal-deep">
                        {new Intl.NumberFormat("fa-IR").format(order.price)} تومان
                      </dd>
                    </div>
                  )}
                </dl>

                {parseJson<string[]>(order.features, []).length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                    {parseJson<string[]>(order.features, []).map((f) => (
                      <li key={f} className="rounded-lg border border-line bg-ivory/40 px-2.5 py-1 text-[12.5px] font-bold text-ink-soft">
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="cut-card p-5 sm:p-6">
                <h2 className="mb-5 text-lg font-black">مسیر پروژه</h2>
                <StatusTimeline current={order.status} history={order.history} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-teal/8 px-5 py-4">
                <span className="inline-flex items-center gap-2 text-[14px] font-black">
                  <MessageSquare size={16} className="text-teal-deep" aria-hidden />
                  {order.messages.length} پیام در این پروژه ثبت شده
                </span>
                <Link href="/auth/login" className="inline-flex items-center gap-1.5 text-[13.5px] font-black underline decoration-teal decoration-2 underline-offset-4">
                  برای گفتگو وارد حساب شو
                  <ArrowLeft size={14} aria-hidden />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
