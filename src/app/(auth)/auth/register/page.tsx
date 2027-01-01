"use client";

// صفحهٔ ثبت‌نام — اکشن سرور + اعتبارسنجی واقعی
import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, UserPlus, User, Mail, Lock, Phone } from "lucide-react";
import { registerAction, type AuthState } from "@/server/actions/auth";
import { cn } from "@/lib/utils";

const initial: AuthState = {};

function Field({
  id,
  label,
  type = "text",
  Icon,
  error,
  autoComplete,
  placeholder,
  dir,
}: {
  id: string;
  label: string;
  type?: string;
  Icon: typeof User;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <Icon
          size={17}
          aria-hidden
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
        <input
          id={id}
          name={id}
          type={type}
          dir={dir}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className={cn("field pr-10", dir === "ltr" && "text-left", error && "error")}
          aria-invalid={Boolean(error)}
        />
      </div>
      {error && <span className="field-error">{error}</span>}
    </div>
  );
}

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerAction, initial);

  return (
    <div className="cut-card animate-[fadeUp_0.6s_cubic-bezier(0.22,1,0.36,1)_both] p-7 sm:p-9">
      <div className="mb-6 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-ink text-teal">
          <UserPlus size={22} aria-hidden />
        </span>
        <h1 className="text-2xl font-black">ساخت حساب کاربری</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          با ثبت‌نام، کد پیگیری سفارش‌ها و پنل پروژه‌ات را داشته باش
        </p>
      </div>

      {state.error && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm font-bold text-coral-deep"
        >
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4" noValidate>
        <Field
          id="name"
          label="نام و نام خانوادگی"
          Icon={User}
          autoComplete="name"
          placeholder="مثلاً سارا محمدی"
          error={state.fields?.name}
        />
        <Field
          id="email"
          label="ایمیل"
          type="email"
          dir="ltr"
          Icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          error={state.fields?.email}
        />
        <Field
          id="password"
          label="رمز عبور (حداقل ۸ نویسه)"
          type="password"
          dir="ltr"
          Icon={Lock}
          autoComplete="new-password"
          placeholder="••••••••"
          error={state.fields?.password}
        />
        <Field
          id="phone"
          label="شماره تماس (اختیاری)"
          type="tel"
          dir="ltr"
          Icon={Phone}
          autoComplete="tel"
          placeholder="09xxxxxxxxx"
          error={state.fields?.phone}
        />

        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "در حال ساخت حساب…" : "ثبت‌نام و ورود"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        حساب داری؟{" "}
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-1 font-bold text-ink underline decoration-teal decoration-2 underline-offset-4"
        >
          وارد شو <ArrowLeft size={14} aria-hidden />
        </Link>
      </p>
    </div>
  );
}
