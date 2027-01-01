// صفحهٔ تماس — فرم واقعی با اعتبارسنجی سمت سرور + اطلاعات ارتباطی از تنظیمات
"use client";

import { useActionState } from "react";
import { Mail, User, MessageSquare, Send, CheckCircle2, Phone, MapPin, Clock, Instagram, Send as SendIcon, Loader2 } from "lucide-react";
import { contactAction, type ContactState } from "@/server/actions/contact";
import { cn } from "@/lib/utils";

const initial: ContactState = {};

type Props = {
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  workingHours?: string;
  instagram?: string;
  telegram?: string;
  whatsapp?: string;
};

function InstagramIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ContactForm({
  contactEmail,
  contactPhone,
  address,
  workingHours,
  instagram,
  telegram,
  whatsapp,
}: Props) {
  const [state, formAction, pending] = useActionState(contactAction, initial);

  const channels = [
    { icon: Mail, label: "ایمیل", value: contactEmail, href: contactEmail ? `mailto:${contactEmail}` : undefined, ltr: true },
    { icon: Phone, label: "تلفن", value: contactPhone, href: contactPhone ? `tel:${contactPhone.replace(/\s/g, "")}` : undefined, ltr: true },
    { icon: MapPin, label: "آدرس", value: address, ltr: false },
    { icon: Clock, label: "ساعات کاری", value: workingHours, ltr: false },
  ].filter((c) => c.value && c.value.trim());

  const socials = [
    { label: "اینستاگرام", href: instagram, Icon: InstagramIcon },
    { label: "تلگرام", href: telegram, Icon: SendIcon },
    { label: "واتساپ", href: whatsapp, Icon: SendIcon },
  ].filter((s) => s.href && s.href.trim());

  if (state.ok) {
    return (
      <div className="cut-card flex flex-col items-center gap-4 p-8 text-center" role="status">
        <span className="grid size-16 place-items-center rounded-full bg-teal/15 text-teal-deep">
          <CheckCircle2 size={32} aria-hidden />
        </span>
        <h2 className="text-xl font-black">پیامت ثبت شد ✓</h2>
        <p className="max-w-sm text-[14.5px] leading-8 text-muted">
          پیام شما دریافت شد و در پنل مدیریت ثبت گردید؛ معمولاً همان روز پاسخ می‌دهیم.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="btn btn-ghost"
        >
          ارسال پیام دیگر
        </button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* فرم */}
      <form action={formAction} noValidate className="cut-card space-y-4 p-6 md:p-8">
        <h2 className="text-lg font-black">پیام بده</h2>
        <p className="-mt-2 text-[13.5px] text-muted">فرم زیر واقعاً ثبت می‌شود و مدیر آن را می‌بیند.</p>

        {state.error && (
          <div role="alert" className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm font-bold text-coral-deep">
            {state.error}
          </div>
        )}

        <div>
          <label htmlFor="c-name" className="field-label">نام و نام خانوادگی</label>
          <div className="relative">
            <User size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input id="c-name" name="name" autoComplete="name" placeholder="مثلاً سارا محمدی"
              className={cn("field pr-10", state.fields?.name && "error")} aria-invalid={Boolean(state.fields?.name)} />
          </div>
          {state.fields?.name && <span className="field-error">{state.fields.name}</span>}
        </div>

        <div>
          <label htmlFor="c-email" className="field-label">ایمیل (برای پاسخ)</label>
          <div className="relative">
            <Mail size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input id="c-email" name="email" type="email" dir="ltr" autoComplete="email" placeholder="you@example.com"
              className={cn("field pr-10 text-left", state.fields?.email && "error")} aria-invalid={Boolean(state.fields?.email)} />
          </div>
          {state.fields?.email && <span className="field-error">{state.fields.email}</span>}
        </div>

        <div>
          <label htmlFor="c-body" className="field-label">متن پیام</label>
          <div className="relative">
            <MessageSquare size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 text-muted" />
            <textarea id="c-body" name="body" rows={5} placeholder="سوال یا توضیح پروژه‌ات را بنویس…"
              className={cn("field resize-y pr-10 pt-3", state.fields?.body && "error")} aria-invalid={Boolean(state.fields?.body)} />
          </div>
          {state.fields?.body && <span className="field-error">{state.fields.body}</span>}
        </div>

        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? (<><Loader2 size={16} className="animate-spin" aria-hidden /> در حال ارسال…</>) : (<><Send size={16} aria-hidden /> ارسال پیام</>)}
        </button>
      </form>

      {/* کانال‌های ارتباطی */}
      <aside className="space-y-5">
        <div className="cut-card p-6">
          <h2 className="mb-4 text-[15px] font-black">راه‌های ارتباطی</h2>
          <ul className="space-y-3.5">
            {channels.map((c) => (
              <li key={c.label} className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-teal/12 text-teal-deep">
                  <c.icon size={16} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12.5px] font-bold text-muted">{c.label}</span>
                  {c.href ? (
                    <a href={c.href} dir={c.ltr ? "ltr" : undefined}
                      className="block truncate text-[14px] font-black transition hover:text-teal" style={c.ltr ? { textAlign: "left" } : undefined}>
                      {c.value}
                    </a>
                  ) : (
                    <span className="block text-[14px] font-black">{c.value}</span>
                  )}
                </span>
              </li>
            ))}
            {channels.length === 0 && (
              <li className="text-[13.5px] leading-7 text-muted">
                اطلاعات تماس هنوز در پنل مدیریت ثبت نشده؛ به‌زودی اضافه می‌شود.
              </li>
            )}
          </ul>

          {socials.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              {socials.map((s) => (
                <a key={s.label} href={s.href!} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[12.5px] font-black transition hover:border-teal hover:text-teal-deep">
                  <s.Icon size={14} /> {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="cut-card bg-teal/8 p-6">
          <h2 className="text-[15px] font-black">سریع‌ترین راه؟</h2>
          <p className="mt-2 text-[13.5px] leading-7 text-muted">
            اگر هدفت مشخص است، همان فرم سفارش را پر کن تا با کد پیگیری پیگیری کنی.
          </p>
        </div>
      </aside>
    </div>
  );
}
