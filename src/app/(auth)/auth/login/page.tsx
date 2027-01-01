"use client";

// صفحهٔ ورود — اکشن سرور + اعتبارسنجی واقعی + محدودسازی تلاش
import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, LogIn, Mail, Lock } from "lucide-react";
import { loginAction, type AuthState } from "@/server/actions/auth";
import { cn } from "@/lib/utils";

const initial: AuthState = {};

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <div className="cut-card animate-[fadeUp_0.6s_cubic-bezier(0.22,1,0.36,1)_both] p-7 sm:p-9">
      <div className="mb-6 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-ink text-teal">
          <LogIn size={22} aria-hidden />
        </span>
        <h1 className="text-2xl font-black">خوش برگشتی</h1>
        <p className="mt-2 text-sm leading-7 text-muted">
          برای پیگیری سفارش‌هایت وارد حساب شو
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
        <div>
          <label htmlFor="email" className="field-label">
            ایمیل
          </label>
          <div className="relative">
            <Mail
              size={17}
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="email"
              name="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              placeholder="you@example.com"
              className={cn("field pr-10 text-left", state.fields?.email && "error")}
              aria-invalid={Boolean(state.fields?.email)}
            />
          </div>
          {state.fields?.email && <span className="field-error">{state.fields.email}</span>}
        </div>

        <div>
          <label htmlFor="password" className="field-label">
            رمز عبور
          </label>
          <div className="relative">
            <Lock
              size={17}
              aria-hidden
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              id="password"
              name="password"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              placeholder="••••••••"
              className={cn("field pr-10 text-left", state.fields?.password && "error")}
              aria-invalid={Boolean(state.fields?.password)}
            />
          </div>
          {state.fields?.password && <span className="field-error">{state.fields.password}</span>}
        </div>

        <button type="submit" disabled={pending} className="btn btn-primary w-full">
          {pending ? "در حال ورود…" : "ورود به حساب"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        حساب نداری؟{" "}
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-1 font-bold text-ink underline decoration-teal decoration-2 underline-offset-4"
        >
          ثبت‌نام کن <ArrowLeft size={14} aria-hidden />
        </Link>
      </p>
    </div>
  );
}
