"use client";

// فرم‌های تنظیمات حساب — پروفایل و تغییر رمز
import { useActionState } from "react";
import { User, Phone, Lock, Save, Loader2, Check } from "lucide-react";
import {
  updateProfileAction,
  changePasswordAction,
  type ProfileState,
} from "@/server/actions/orders";
import { cn } from "@/lib/utils";

const initial: ProfileState = {};

export function ProfileForm({ name, phone }: { name: string; phone?: string }) {
  const [state, action, pending] = useActionState(updateProfileAction, initial);

  return (
    <form action={action} className="space-y-4">
      <h2 className="text-lg font-black">اطلاعات حساب</h2>

      {state.ok && (
        <p role="status" className="flex items-center gap-2 rounded-xl border border-teal/50 bg-teal/10 px-4 py-2.5 text-[13.5px] font-black text-teal-deep">
          <Check size={15} aria-hidden /> با موفقیت ذخیره شد
        </p>
      )}
      {state.error && (
        <p role="alert" className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-2.5 text-[13.5px] font-bold text-coral-deep">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="p-name" className="field-label">نام و نام خانوادگی</label>
        <div className="relative">
          <User size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input id="p-name" name="name" defaultValue={name} maxLength={80}
            className={cn("field pr-10", state.fields?.name && "error")} />
        </div>
        {state.fields?.name && <span className="field-error">{state.fields.name}</span>}
      </div>

      <div>
        <label htmlFor="p-phone" className="field-label">شماره تماس</label>
        <div className="relative">
          <Phone size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input id="p-phone" name="phone" dir="ltr" defaultValue={phone ?? ""} placeholder="09xxxxxxxxx"
            className={cn("field pr-10 text-left", state.fields?.phone && "error")} />
        </div>
        {state.fields?.phone && <span className="field-error">{state.fields.phone}</span>}
      </div>

      <button type="submit" disabled={pending} className="btn btn-primary">
        {pending ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Save size={16} aria-hidden />}
        ذخیرهٔ تغییرات
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePasswordAction, initial);

  return (
    <form action={action} className="space-y-4">
      <h2 className="text-lg font-black">تغییر رمز عبور</h2>

      {state.ok && (
        <p role="status" className="flex items-center gap-2 rounded-xl border border-teal/50 bg-teal/10 px-4 py-2.5 text-[13.5px] font-black text-teal-deep">
          <Check size={15} aria-hidden /> رمز عبور تغییر کرد
        </p>
      )}
      {state.error && (
        <p role="alert" className="rounded-xl border border-coral/40 bg-coral/10 px-4 py-2.5 text-[13.5px] font-bold text-coral-deep">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="p-current" className="field-label">رمز فعلی</label>
        <div className="relative">
          <Lock size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input id="p-current" name="current" type="password" dir="ltr" autoComplete="current-password"
            className={cn("field pr-10 text-left", state.fields?.current && "error")} />
        </div>
        {state.fields?.current && <span className="field-error">{state.fields.current}</span>}
      </div>

      <div>
        <label htmlFor="p-next" className="field-label">رمز جدید (حداقل ۸ نویسه)</label>
        <div className="relative">
          <Lock size={17} aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input id="p-next" name="next" type="password" dir="ltr" autoComplete="new-password"
            className={cn("field pr-10 text-left", state.fields?.next && "error")} />
        </div>
        {state.fields?.next && <span className="field-error">{state.fields.next}</span>}
      </div>

      <button type="submit" disabled={pending} className="btn btn-ghost">
        {pending ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Lock size={16} aria-hidden />}
        تغییر رمز
      </button>
    </form>
  );
}
