"use client";

// گفتگوی مشتری و مدیر روی یک سفارش
import { useActionState, useRef, useEffect } from "react";
import { Send, Loader2, MessageSquare } from "lucide-react";
import { sendOrderMessageAction, type MessageState } from "@/server/actions/orders";
import { cn } from "@/lib/utils";

type Msg = {
  id: string;
  body: string;
  senderRole: string;
  senderName: string;
  createdAt: string;
};

const initial: MessageState = {};

export function OrderMessages({
  orderId,
  messages,
  canSend,
}: {
  orderId: string;
  messages: Msg[];
  canSend: boolean;
}) {
  const [state, formAction, pending] = useActionState(sendOrderMessageAction, initial);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.ok) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [state.ok, messages.length]);

  return (
    <section className="cut-card p-5 sm:p-6">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-black">
        <MessageSquare size={17} className="text-teal" aria-hidden />
        گفتگوی پروژه
        <span className="mr-auto text-[12.5px] font-bold text-muted">
          {new Intl.NumberFormat("fa-IR").format(messages.length)} پیام
        </span>
      </h2>

      {messages.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line bg-ivory/40 px-4 py-6 text-center text-[13.5px] leading-7 text-muted">
          هنوز پیامی رد و بدل نشده. اگر سؤالی داری همین‌جا بنویس؛ مدیر پاسخ می‌دهد.
        </p>
      ) : (
        <ul className="max-h-[26rem] space-y-3 overflow-y-auto pl-1">
          {messages.map((m) => {
            const mine = m.senderRole === "CLIENT";
            return (
              <li key={m.id} className={cn("flex", mine ? "justify-start" : "justify-end")}>
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-[14px] leading-7",
                    mine ? "border border-line bg-ivory/60 rounded-tr-sm" : "bg-ink text-ivory rounded-tl-sm"
                  )}
                >
                  <div className="mb-1 flex items-center gap-2 text-[11.5px] font-black opacity-70">
                    <span>{mine ? "شما" : "مدیر"}</span>
                    <span>
                      {new Intl.DateTimeFormat("fa-IR", {
                        dateStyle: "short",
                        timeStyle: "short",
                      }).format(new Date(m.createdAt))}
                    </span>
                  </div>
                  <p className="whitespace-pre-line">{m.body}</p>
                </div>
              </li>
            );
          })}
          <div ref={endRef} />
        </ul>
      )}

      {canSend ? (
        <form action={formAction} className="mt-5 border-t border-line pt-4">
          <input type="hidden" name="orderId" value={orderId} />
          {state.error && (
            <p role="alert" className="mb-3 rounded-lg border border-coral/40 bg-coral/10 px-3 py-2 text-[13px] font-bold text-coral-deep">
              {state.error}
            </p>
          )}
          <label htmlFor="msg-body" className="field-label">
            پیام جدید
          </label>
          <textarea
            id="msg-body"
            name="body"
            rows={3}
            placeholder="سؤال، توضیح یا درخواست اصلاحت را بنویس…"
            className="field resize-y pt-3"
            required
            minLength={2}
            maxLength={2000}
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[12px] text-muted">پاسخ معمولاً همان روز داده می‌شود.</span>
            <button type="submit" disabled={pending} className="btn btn-primary !py-2.5 text-[13.5px]">
              {pending ? (
                <Loader2 size={15} className="animate-spin" aria-hidden />
              ) : (
                <Send size={15} aria-hidden />
              )}
              ارسال پیام
            </button>
          </div>
        </form>
      ) : (
        <p className="mt-5 border-t border-line pt-4 text-[13px] text-muted">
          این سفارش بایگانی شده و امکان ارسال پیام ندارد.
        </p>
      )}
    </section>
  );
}
