"use client";

// فرم ثبت نظر پس از تحویل پروژه — پس از ثبت، نظر PENDING و منتظر تأیید مدیر می‌شود
import { useActionState, useState } from "react";
import { Star, Loader2, CheckCircle2 } from "lucide-react";
import { submitReviewAction, type ReviewState } from "@/server/actions/orders";
import { cn } from "@/lib/utils";

const initial: ReviewState = {};

export function ReviewForm({
  orderId,
  defaultName,
}: {
  orderId: string;
  defaultName: string;
}) {
  const [state, formAction, pending] = useActionState(submitReviewAction, initial);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);

  if (state.ok) {
    return (
      <section className="cut-card flex flex-col items-center gap-3 p-6 text-center" role="status">
        <CheckCircle2 size={34} className="text-teal-deep" aria-hidden />
        <h2 className="text-lg font-black">نظرت ثبت شد ✓</h2>
        <p className="max-w-sm text-[13.5px] leading-7 text-muted">
          بعد از تأیید مدیر، نظرت در صفحهٔ «نظرات مشتریان» نمایش داده می‌شود.
        </p>
      </section>
    );
  }

  return (
    <section className="cut-card p-5 sm:p-6">
      <h2 className="mb-1 text-lg font-black">نظرت را ثبت کن</h2>
      <p className="mb-4 text-[13.5px] leading-7 text-muted">
        پروژه تحویل داده شده؛ نظر واقعیات برای نمایش در سایت، بعد از تأیید مدیر منتشر می‌شود.
      </p>

      <form action={formAction} className="space-y-4">
        <input type="hidden" name="orderId" value={orderId} />
        <input type="hidden" name="rating" value={rating} />

        {state.error && (
          <p role="alert" className="rounded-lg border border-coral/40 bg-coral/10 px-3 py-2 text-[13px] font-bold text-coral-deep">
            {state.error}
          </p>
        )}

        <div>
          <span className="field-label">امتیاز</span>
          <div className="flex gap-1.5" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="امتیاز">
            {[1, 2, 3, 4, 5].map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={rating === v}
                aria-label={`${v} از ۵`}
                onMouseEnter={() => setHover(v)}
                onClick={() => setRating(v)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  size={28}
                  strokeWidth={1.8}
                  className={cn(
                    (hover || rating) >= v ? "fill-coral text-coral" : "text-line"
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="rv-name" className="field-label">نام نمایشی</label>
          <input id="rv-name" name="name" defaultValue={defaultName} maxLength={60}
            className={cn("field", state.fields?.name && "error")} />
          {state.fields?.name && <span className="field-error">{state.fields.name}</span>}
        </div>

        <div>
          <label htmlFor="rv-text" className="field-label">متن نظر</label>
          <textarea id="rv-text" name="text" rows={4} maxLength={1500}
            placeholder="چه تجربه‌ای از فرآیند سفارش و تحویل پروژه داشتی؟"
            className={cn("field resize-y pt-3", state.fields?.text && "error")} />
          {state.fields?.text && <span className="field-error">{state.fields.text}</span>}
        </div>

        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Star size={16} aria-hidden />}
          ثبت نظر
        </button>
      </form>
    </section>
  );
}
