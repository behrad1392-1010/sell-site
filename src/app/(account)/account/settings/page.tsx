// صفحهٔ تنظیمات حساب
import type { Metadata } from "next";
import { db } from "@/server/db";
import { getSessionUser } from "@/server/auth";
import { ProfileForm, PasswordForm } from "@/components/account/SettingsForms";

export const metadata: Metadata = {
  title: "تنظیمات حساب",
  description: "ویرایش نام، شماره تماس و رمز عبور حساب کاربری.",
};

export default async function AccountSettingsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  const full = await db.user.findUnique({
    where: { id: user.id },
    select: { name: true, phone: true, email: true, createdAt: true, role: true },
  });

  return (
    <div className="space-y-6">
      <section className="cut-card p-5 sm:p-6">
        <h1 className="mb-4 text-xl font-black">تنظیمات حساب</h1>

        <div className="mb-6 rounded-2xl border border-line bg-ivory/40 p-4 text-[13.5px] leading-8">
          <p>
            <b className="text-muted">ایمیل:</b>{" "}
            <span dir="ltr" className="font-black">{full?.email}</span>{" "}
            <span className="text-muted">(برای تغییر ایمیل با پشتیبانی تماس بگیر)</span>
          </p>
          <p>
            <b className="text-muted">نوع حساب:</b>{" "}
            {full?.role === "ADMIN" ? "مدیر" : "مشتری"} — عضویت از{" "}
            {full &&
              new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium" }).format(full.createdAt)}
          </p>
        </div>

        <ProfileForm name={full?.name ?? user.name} phone={full?.phone ?? undefined} />
      </section>

      <section className="cut-card p-5 sm:p-6">
        <PasswordForm />
      </section>
    </div>
  );
}
