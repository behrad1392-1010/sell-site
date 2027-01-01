"use client";

// فرم سفارش ۶ مرحله‌ای — اعتبارسنجی در هر مرحله + ثبت نهایی سمت سرور
import { useMemo, useState, useActionState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Loader2,
  Ticket,
  User,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
} from "lucide-react";
import { createOrderAction, type OrderFormState } from "@/server/actions/orders";
import { StepProgress, STEP_LABELS } from "./StepProgress";
import {
  SITE_TYPES,
  FEATURE_OPTIONS,
  DESIGN_STYLES,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";

const initial: OrderFormState = {};

type Data = {
  fullName: string;
  email: string;
  contact: string;
  phone: string;
  siteType: string;
  features: string[];
  customFeatures: string;
  designStyle: string;
  designNotes: string;
  referenceLinks: string;
  budget: string;
  timeline: string;
  notes: string;
};

const EMPTY: Data = {
  fullName: "",
  email: "",
  contact: "",
  phone: "",
  siteType: "",
  features: [],
  customFeatures: "",
  designStyle: "",
  designNotes: "",
  referenceLinks: "",
  budget: "",
  timeline: "",
  notes: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateStep(step: number, d: Data): Record<string, string> {
  const e: Record<string, string> = {};
  if (step === 0) {
    if (d.fullName.trim().length < 2) e.fullName = "نام و نام خانوادگی را وارد کنید";
    if (!EMAIL_RE.test(d.email.trim())) e.email = "ایمیل معتبر نیست";
    if (d.contact.trim().length < 3) e.contact = "یک راه ارتباطی بنویسید (تلگرام/ایمیل/...)";
    if (d.phone.trim() && !/^[0-9+\-\s]{8,20}$/.test(d.phone.trim())) e.phone = "شماره تماس معتبر نیست";
  }
  if (step === 1 && !d.siteType) e.siteType = "یکی از انواع سایت را انتخاب کنید";
  if (step === 2 && d.features.length === 0) e.features = "حداقل یک امکان انتخاب کنید";
  if (step === 3 && !d.designStyle) e.designStyle = "یک سبک طراحی انتخاب کنید";
  if (step === 4) {
    if (!d.budget) e.budget = "محدوده بودجه را انتخاب کنید";
    if (!d.timeline) e.timeline = "زمان مورد انتظار را انتخاب کنید";
  }
  return e;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <span className="field-error">{msg}</span>;
}

export function OrderWizard({
  presetType,
  prefill,
}: {
  presetType?: string;
  prefill?: { name?: string; email?: string; phone?: string };
}) {
  const [step, setStep] = useState(0);
  const [maxVisited, setMaxVisited] = useState(0);
  const [data, setData] = useState<Data>(() => ({
    ...EMPTY,
    fullName: prefill?.name ?? "",
    email: prefill?.email ?? "",
    phone: prefill?.phone ?? "",
    ...(presetType && (SITE_TYPES as readonly string[]).includes(presetType)
      ? { siteType: presetType }
      : {}),
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, formAction, pending] = useActionState(createOrderAction, initial);
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  // پیش‌فرض از ?type= (عنوان خدمت — اگر با انواع سایت یکی نبود، در یادداشت ثبت می‌شود)
  useEffect(() => {
    if (presetType && !(SITE_TYPES as readonly string[]).includes(presetType)) {
      setData((d) =>
        d.notes.includes(presetType) ? d : { ...d, notes: `خدمت موردنظر: ${presetType}\n${d.notes}`.trim() }
      );
    }
  }, [presetType]);

  const set = <K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const n = { ...e };
      delete n[key as string];
      return n;
    });
  };

  const toggleFeature = (f: string) => {
    setData((d) => ({
      ...d,
      features: d.features.includes(f) ? d.features.filter((x) => x !== f) : [...d.features, f],
    }));
    setErrors((e) => {
      if (!e.features) return e;
      const n = { ...e };
      delete n.features;
      return n;
    });
  };

  const goto = (next: number) => {
    const e = validateStep(step, data);
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    setErrors({});
    setStep(next);
    setMaxVisited((m) => Math.max(m, next));
    document.getElementById("order-form-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // ── صفحهٔ موفقیت ──
  if (state.ok && state.code) {
    return (
      <div className="cut-card animate-[fadeUp_.6s_cubic-bezier(.22,1,.36,1)_both] p-7 text-center md:p-10">
        <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full bg-teal/15 text-teal-deep">
          <Check size={34} strokeWidth={2.5} aria-hidden />
        </span>
        <h2 className="text-2xl font-black">سفارش ثبت شد ✓</h2>
        <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-8 text-muted">
          درخواست شما دریافت شد و ما حداکثر ظرف ۲ روز کاری بررسی می‌کنیم. این کد را نگه دارید:
        </p>

        <div className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-teal/60 bg-teal/8 px-5 py-4">
          <Ticket size={20} className="text-teal-deep" aria-hidden />
          <code dir="ltr" className="text-2xl font-black tracking-widest text-ink">
            {state.code}
          </code>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(state.code!);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              } catch {
                /* کپی ممکن نشد */
              }
            }}
            className="mr-auto grid size-9 place-items-center rounded-xl border border-line bg-white transition hover:border-teal"
            aria-label="کپی کد پیگیری"
          >
            {copied ? <Check size={15} className="text-teal-deep" /> : <Copy size={15} />}
          </button>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href={`/track?code=${state.code}`} className="btn btn-primary">
            پیگیری سفارش
            <ArrowLeft size={16} aria-hidden />
          </Link>
          <Link href="/account/orders" className="btn btn-ghost">
            مشاهده در پنل کاربری
          </Link>
        </div>
      </div>
    );
  }

  const summary: { label: string; value: string; step: number }[] = [
    { label: "نام", value: data.fullName, step: 0 },
    { label: "ایمیل", value: data.email, step: 0 },
    { label: "راه ارتباطی", value: data.contact, step: 0 },
    { label: "شماره تماس", value: data.phone || "—", step: 0 },
    { label: "نوع سایت", value: data.siteType, step: 1 },
    {
      label: "امکانات",
      value: data.features.length ? data.features.join("، ") : "—",
      step: 2,
    },
    { label: "امکانات اختصاصی", value: data.customFeatures || "—", step: 2 },
    { label: "سبک طراحی", value: data.designStyle, step: 3 },
    { label: "بودجه", value: data.budget, step: 4 },
    { label: "زمان مورد انتظار", value: data.timeline, step: 4 },
  ];

  return (
    <div id="order-form-top" className="cut-card p-5 sm:p-7 md:p-9">
      <StepProgress current={step} maxVisited={maxVisited} onJump={goto} />

      {state.error && (
        <div role="alert" className="mb-5 rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm font-bold text-coral-deep">
          {state.error}
        </div>
      )}

      <form action={formAction} noValidate>
        {/* ── داده‌های همهٔ مراحل (همیشه در فرم‌اند) ── */}
        <input type="hidden" name="fullName" value={data.fullName} />
        <input type="hidden" name="email" value={data.email} />
        <input type="hidden" name="contact" value={data.contact} />
        <input type="hidden" name="phone" value={data.phone} />
        <input type="hidden" name="siteType" value={data.siteType} />
        <input type="hidden" name="customFeatures" value={data.customFeatures} />
        <input type="hidden" name="designStyle" value={data.designStyle} />
        <input type="hidden" name="designNotes" value={data.designNotes} />
        <input type="hidden" name="referenceLinks" value={data.referenceLinks} />
        <input type="hidden" name="budget" value={data.budget} />
        <input type="hidden" name="timeline" value={data.timeline} />
        <input type="hidden" name="notes" value={data.notes} />
        {data.features.map((f) => (
          <input key={f} type="hidden" name="features" value={f} />
        ))}

        {/* ── مرحله ۱: اطلاعات تماس ── */}
        {step === 0 && (
          <fieldset className="space-y-4">
            <legend className="mb-1 text-lg font-black">چطور باهات تماس بگیریم؟</legend>
            <p className="mb-4 text-[13.5px] leading-7 text-muted">
              این اطلاعات فقط برای پیگیری سفارش استفاده می‌شود.
            </p>

            <div>
              <label htmlFor="o-fullName" className="field-label">نام و نام خانوادگی *</label>
              <div className="relative">
                <User size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input id="o-fullName" autoComplete="name" placeholder="مثلاً سارا محمدی"
                  value={data.fullName} onChange={(e) => set("fullName", e.target.value)}
                  className={cn("field pr-10", errors.fullName && "error")} aria-invalid={Boolean(errors.fullName)} />
              </div>
              <FieldError msg={errors.fullName} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="o-email" className="field-label">ایمیل *</label>
                <div className="relative">
                  <Mail size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input id="o-email" type="email" dir="ltr" autoComplete="email" placeholder="you@example.com"
                    value={data.email} onChange={(e) => set("email", e.target.value)}
                    className={cn("field pr-10 text-left", errors.email && "error")} aria-invalid={Boolean(errors.email)} />
                </div>
                <FieldError msg={errors.email} />
              </div>
              <div>
                <label htmlFor="o-phone" className="field-label">شماره تماس (اختیاری)</label>
                <div className="relative">
                  <Phone size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input id="o-phone" type="tel" dir="ltr" autoComplete="tel" placeholder="09xxxxxxxxx"
                    value={data.phone} onChange={(e) => set("phone", e.target.value)}
                    className={cn("field pr-10 text-left", errors.phone && "error")} aria-invalid={Boolean(errors.phone)} />
                </div>
                <FieldError msg={errors.phone} />
              </div>
            </div>

            <div>
              <label htmlFor="o-contact" className="field-label">راه ارتباطی دلخواه *</label>
              <div className="relative">
                <MessageSquare size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-3.5 text-muted" />
                <input id="o-contact" placeholder="مثلاً تلگرام: @username یا شماره واتساپ"
                  value={data.contact} onChange={(e) => set("contact", e.target.value)}
                  className={cn("field pr-10", errors.contact && "error")} aria-invalid={Boolean(errors.contact)} />
              </div>
              <FieldError msg={errors.contact} />
            </div>
          </fieldset>
        )}

        {/* ── مرحله ۲: نوع سایت ── */}
        {step === 1 && (
          <fieldset>
            <legend className="mb-1 text-lg font-black">سایتت چه نوعی است؟</legend>
            <p className="mb-4 text-[13.5px] leading-7 text-muted">نزدیک‌ترین گزینه را انتخاب کن؛ در مراحل بعد توضیح می‌دهی.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SITE_TYPES.map((t) => (
                <label key={t} className={cn(
                  "cursor-pointer rounded-2xl border-2 p-4 text-center transition",
                  data.siteType === t ? "border-teal bg-teal/10 shadow-[0_0_0_3px_rgba(0,201,183,0.15)]" : "border-line bg-white hover:border-ink/30"
                )}>
                  <input type="radio" name="siteType-radio" className="sr-only" checked={data.siteType === t} onChange={() => set("siteType", t)} />
                  <span className="block text-[14.5px] font-black">{t}</span>
                  {data.siteType === t && <Check size={16} className="mx-auto mt-1.5 text-teal-deep" aria-hidden />}
                </label>
              ))}
            </div>
            <FieldError msg={errors.siteType} />
          </fieldset>
        )}

        {/* ── مرحله ۳: امکانات ── */}
        {step === 2 && (
          <fieldset>
            <legend className="mb-1 text-lg font-black">چه امکاناتی لازم داری؟</legend>
            <p className="mb-4 text-[13.5px] leading-7 text-muted">چند تا انتخاب کن؛ امکانات بیشتر = زمان و هزینهٔ بیشتر.</p>
            <div className="flex flex-wrap gap-2.5">
              {FEATURE_OPTIONS.map((f) => {
                const on = data.features.includes(f);
                return (
                  <button key={f} type="button" onClick={() => toggleFeature(f)} aria-pressed={on}
                    className={cn(
                      "rounded-full border-2 px-4 py-2 text-[13.5px] font-black transition",
                      on ? "border-teal bg-teal text-ink" : "border-line bg-white text-ink-soft hover:border-ink/40"
                    )}>
                    {on && <Check size={13} className="ml-1.5 inline" aria-hidden />}
                    {f}
                  </button>
                );
              })}
            </div>
            <FieldError msg={errors.features} />

            <div className="mt-5">
              <label htmlFor="o-custom" className="field-label">امکانات دیگر (اختیاری)</label>
              <textarea id="o-custom" rows={3} placeholder="مثلاً: اتصال به سامانهٔ پیامک، فاکتور فروش، عضویت ویژه…"
                value={data.customFeatures} onChange={(e) => set("customFeatures", e.target.value)} className="field resize-y pt-3" />
            </div>
          </fieldset>
        )}

        {/* ── مرحله ۴: سبک طراحی ── */}
        {step === 3 && (
          <fieldset>
            <legend className="mb-1 text-lg font-black">چه حسی داشته باشه؟</legend>
            <p className="mb-4 text-[13.5px] leading-7 text-muted">سبکی که به برند و مخاطبت نزدیک‌تر است را بزن.</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {DESIGN_STYLES.map((s) => (
                <label key={s} className={cn(
                  "cursor-pointer rounded-2xl border-2 px-4 py-3.5 text-center transition",
                  data.designStyle === s ? "border-teal bg-teal/10" : "border-line bg-white hover:border-ink/30"
                )}>
                  <input type="radio" name="style-radio" className="sr-only" checked={data.designStyle === s} onChange={() => set("designStyle", s)} />
                  <span className="text-[14.5px] font-black">{s}</span>
                </label>
              ))}
            </div>
            <FieldError msg={errors.designStyle} />

            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="o-dnotes" className="field-label">توضیح ظاهر (اختیاری)</label>
                <textarea id="o-dnotes" rows={3} placeholder="مثلاً: رنگ اصلی برند آبی است، از تصاویر واقعی محصولات استفاده شود…"
                  value={data.designNotes} onChange={(e) => set("designNotes", e.target.value)} className="field resize-y pt-3" />
              </div>
              <div>
                <label htmlFor="o-refs" className="field-label">سایت‌هایی که پسندیدی (اختیاری)</label>
                <textarea id="o-refs" rows={2} placeholder="لینک ۲-۳ سایتی که خوشت آمده"
                  value={data.referenceLinks} onChange={(e) => set("referenceLinks", e.target.value)} className="field resize-y pt-3" />
              </div>
            </div>
          </fieldset>
        )}

        {/* ── مرحله ۵: بودجه و زمان ── */}
        {step === 4 && (
          <fieldset className="space-y-5">
            <legend className="mb-1 text-lg font-black">بودجه و زمان‌بندی</legend>

            <div>
              <span className="field-label">محدودهٔ بودجه *</span>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {BUDGET_OPTIONS.map((b) => (
                  <label key={b} className={cn(
                    "cursor-pointer rounded-2xl border-2 px-4 py-3 text-center text-[14px] font-black transition",
                    data.budget === b ? "border-teal bg-teal/10" : "border-line bg-white hover:border-ink/30"
                  )}>
                    <input type="radio" name="budget-radio" className="sr-only" checked={data.budget === b} onChange={() => set("budget", b)} />
                    {b}
                  </label>
                ))}
              </div>
              <FieldError msg={errors.budget} />
            </div>

            <div>
              <span className="field-label">زمان مورد انتظار *</span>
              <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {TIMELINE_OPTIONS.map((t) => (
                  <label key={t} className={cn(
                    "cursor-pointer rounded-2xl border-2 px-3 py-3 text-center text-[13.5px] font-black transition",
                    data.timeline === t ? "border-teal bg-teal/10" : "border-line bg-white hover:border-ink/30"
                  )}>
                    <input type="radio" name="timeline-radio" className="sr-only" checked={data.timeline === t} onChange={() => set("timeline", t)} />
                    {t}
                  </label>
                ))}
              </div>
              <FieldError msg={errors.timeline} />
            </div>

            <div>
              <label htmlFor="o-notes" className="field-label">توضیحات بیشتر (اختیاری)</label>
              <textarea id="o-notes" rows={4} placeholder="هر چیزی که باید بدانیم…"
                value={data.notes} onChange={(e) => set("notes", e.target.value)} className="field resize-y pt-3" />
            </div>
          </fieldset>
        )}

        {/* ── مرحله ۶: بررسی نهایی ── */}
        {step === 5 && (
          <div>
            <legend className="mb-1 text-lg font-black">درست بودن اطلاعات را ببین</legend>
            <p className="mb-4 text-[13.5px] leading-7 text-muted">
              اگر چیزی اشتباه است، روی «ویرایش» همان بخش بزن.
            </p>

            <dl className="overflow-hidden rounded-2xl border border-line">
              {summary.map((s, i) => (
                <div key={s.label} className={cn("flex items-start gap-4 px-4 py-3 text-[14px]", i % 2 ? "bg-ivory/50" : "bg-white")}>
                  <dt className="w-32 shrink-0 font-bold text-muted">{s.label}</dt>
                  <dd className="min-w-0 flex-1 font-black leading-7">{s.value || "—"}</dd>
                  <button type="button" onClick={() => goto(s.step)}
                    className="shrink-0 rounded-lg border border-line px-2.5 py-1 text-[12px] font-black transition hover:border-teal hover:text-teal-deep">
                    ویرایش
                  </button>
                </div>
              ))}
            </dl>

            {(data.designNotes || data.referenceLinks || data.customFeatures) && (
              <div className="mt-4 rounded-2xl border border-line bg-ivory/40 p-4">
                <h3 className="mb-2 text-[14px] font-black">توضیحات تکمیلی</h3>
                {data.customFeatures && <p className="text-[13.5px] leading-7 text-ink-soft"><b>امکانات اختصاصی:</b> {data.customFeatures}</p>}
                {data.designNotes && <p className="mt-1 text-[13.5px] leading-7 text-ink-soft"><b>ظاهر:</b> {data.designNotes}</p>}
                {data.referenceLinks && <p className="mt-1 text-[13.5px] leading-7 text-ink-soft"><b>نمونه‌ها:</b> {data.referenceLinks}</p>}
              </div>
            )}

            <label className="mt-5 flex items-start gap-3 rounded-2xl border border-line bg-teal/6 p-4 text-[13.5px] leading-7">
              <input type="checkbox" name="confirm" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-1 size-4.5 shrink-0 accent-[#00C9B7]" />
              <span>
                اطلاعات بالا را بررسی کردم و می‌دانم پس از ثبت، کد پیگیری می‌گیرم و تیم حداکثر ظرف ۲ روز کاری پاسخ می‌دهد.
              </span>
            </label>
          </div>
        )}

        {/* ── دکمه‌های ناوبری ── */}
        <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
          {step > 0 ? (
            <button type="button" onClick={() => setStep(step - 1)} className="btn btn-ghost">
              <ArrowRight size={16} aria-hidden /> مرحلهٔ قبل
            </button>
          ) : (
            <Link href="/" className="btn btn-ghost">انصراف</Link>
          )}

          {step < STEP_LABELS.length - 1 ? (
            <button type="button" onClick={() => goto(step + 1)} className="btn btn-primary">
              مرحلهٔ بعد <ArrowLeft size={16} aria-hidden />
            </button>
          ) : (
            <button type="submit" disabled={pending || !confirmed} className="btn btn-primary">
              {pending ? (<><Loader2 size={16} className="animate-spin" aria-hidden /> در حال ثبت…</>) : (<><Sparkles size={16} aria-hidden /> ثبت نهایی سفارش</>)}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
