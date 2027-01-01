// جزئیات سفارش — خلاصه، تایم‌لاین وضعیت، گفتگو و ثبت نظر
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Ticket, Calendar, Palette, Wallet, Clock, Pencil } from "lucide-react";
import { db } from "@/server/db";
import { getSessionUser } from "@/server/auth";
import { StatusBadge, StatusTimeline } from "@/components/order/StatusTimeline";
import { OrderMessages } from "@/components/account/OrderMessages";
import { ReviewForm } from "@/components/account/ReviewForm";
import { parseJson } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const user = await getSessionUser();
  if (!user) notFound();

  const order = await db.order.findUnique({
    where: { id },
    include: {
      history: { orderBy: { createdAt: "asc" } },
      messages: { orderBy: { createdAt: "asc" } },
    },
  });

  // کنترل مالکیت: فقط صاحب سفارش یا مدیر
  if (!order || (order.userId !== user.id && user.role !== "ADMIN")) notFound();

  // علامت‌گذاری پیام‌های مدیر به‌عنوان خوانده‌شده
  if (user.role !== "ADMIN") {
    await db.orderMessage.updateMany({
      where: { orderId: order.id, senderRole: "ADMIN", readAt: null },
      data: { readAt: new Date() },
    });
  }

  const myReview = user.id
    ? await db.review.findFirst({
        where: { userId: user.id, projectTitle: order.code },
        select: { id: true, status: true },
      })
    : null;

  const features = parseJson<string[]>(order.features, []);

  const messages = order.messages.map((m) => ({
    id: m.id,
    body: m.body,
    senderRole: m.senderRole,
    senderName: "",
    createdAt: m.createdAt.toISOString(),
  }));

  const facts = [
    { icon: Calendar, label: "تاریخ ثبت", value: new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(order.createdAt) },
    { icon: Ticket, label: "کد پیگیری", value: order.code, ltr: true },
    { icon: Palette, label: "سبک طراحی", value: order.designStyle },
    { icon: Wallet, label: "بودجه", value: order.budget || "—" },
    { icon: Clock, label: "زمان مورد انتظار", value: order.timeline || "—" },
    { icon: Pencil, label: "قیمت پیشنهادی", value: order.price != null ? `${new Intl.NumberFormat("fa-IR").format(order.price)} تومان` : "هنوز ارسال نشده" },
  ];

  return (
    <div className="space-y-6">
      {/* بازگشت */}
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-black text-muted transition hover:text-ink"
      >
        <ArrowRight size={15} aria-hidden /> بازگشت به سفارش‌ها
      </Link>

      {/* خلاصه */}
      <section className="cut-card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <h1 className="text-xl font-black md:text-2xl">سفارش {order.siteType}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <code dir="ltr" className="rounded-lg border border-line bg-ivory/50 px-2.5 py-1 text-[13px] font-black tracking-widest">
                {order.code}
              </code>
              <span className="text-[12.5px] text-muted">
                {new Intl.DateTimeFormat("fa-IR", { dateStyle: "full" }).format(order.createdAt)}
              </span>
            </div>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="flex items-start gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-teal/12 text-teal-deep">
                <f.icon size={15} aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-bold text-muted">{f.label}</span>
                <span className="block truncate text-[14px] font-black" dir={f.ltr ? "ltr" : undefined} style={f.ltr ? { textAlign: "left" } : undefined}>
                  {f.value}
                </span>
              </span>
            </div>
          ))}
        </dl>

        {features.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
            {features.map((f) => (
              <li key={f} className="rounded-lg border border-line bg-ivory/40 px-2.5 py-1 text-[12.5px] font-bold text-ink-soft">
                {f}
              </li>
            ))}
          </ul>
        )}

        {(order.customFeatures || order.designNotes || order.notes || order.referenceLinks) && (
          <div className="mt-4 space-y-2 rounded-2xl border border-line bg-ivory/40 p-4 text-[13.5px] leading-7">
            {order.customFeatures && <p><b>امکانات اختصاصی:</b> {order.customFeatures}</p>}
            {order.designNotes && <p><b>توضیح ظاهر:</b> {order.designNotes}</p>}
            {order.referenceLinks && <p><b>نمونه‌های دلخواه:</b> {order.referenceLinks}</p>}
            {order.notes && <p><b>یادداشت:</b> {order.notes}</p>}
          </div>
        )}

        {/* ارتباط ثبت‌شده */}
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4 text-[13.5px]">
          <span><b className="text-muted">ایمیل:</b> <span dir="ltr">{order.email}</span></span>
          <span><b className="text-muted">راه ارتباطی:</b> {order.contact}</span>
          {order.phone && <span><b className="text-muted">تلفن:</b> <span dir="ltr">{order.phone}</span></span>}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* مسیر پروژه */}
        <section className="cut-card p-5 sm:p-6">
          <h2 className="mb-5 text-lg font-black">مسیر پروژه</h2>
          <StatusTimeline current={order.status} history={order.history} />
        </section>

        {/* گفتگو */}
        <OrderMessages
          orderId={order.id}
          messages={messages}
          canSend={!order.archived}
        />
      </div>

      {/* نظر — فقط بعد از تحویل */}
      {order.status === "DELIVERED" && !myReview && (
        <ReviewForm orderId={order.id} defaultName={order.fullName} />
      )}
      {myReview && (
        <section className="cut-card p-5 text-center text-[14px] font-black text-teal-deep">
          نظر شما برای این سفارش ثبت شده و{" "}
          {myReview.status === "APPROVED" ? "منتشر شده است" : "پس از تأیید مدیر منتشر می‌شود"}.
        </section>
      )}
    </div>
  );
}
