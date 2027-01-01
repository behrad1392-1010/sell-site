"use server";

// اکشن‌های احراز هویت: ورود، ثبت‌نام، خروج
import { redirect } from "next/navigation";
import { db } from "@/server/db";
import {
  createSession,
  destroySession,
  getRequestIp,
  hashPassword,
  verifyPassword,
} from "@/server/auth";
import { rateLimit } from "@/server/rate-limit";
import { fieldErrors, loginSchema, registerSchema } from "@/server/validation";

export type AuthState = {
  ok?: boolean;
  error?: string;
  fields?: Record<string, string>;
};

const empty: AuthState = {};

export async function loginAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };

  const ip = getRequestIp(new Headers());
  const key = `login:${ip}:${parsed.data.email.toLowerCase()}`;
  if (!rateLimit(key, 5, 10 * 60 * 1000)) {
    return { error: "تعداد تلاش‌ها زیاد است؛ ۱۰ دقیقه دیگر دوباره امتحان کنید" };
  }

  const user = await db.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    return { error: "ایمیل یا رمز عبور درست نیست" };
  }

  await createSession(user.id);
  redirect(user.role === "ADMIN" ? "/admin" : "/account");
}

export async function registerAction(
  _prev: AuthState,
  formData: FormData
): Promise<AuthState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    phone: formData.get("phone") || undefined,
  });
  if (!parsed.success) return { fields: fieldErrors(parsed.error) };

  const ip = getRequestIp(new Headers());
  if (!rateLimit(`register:${ip}`, 5, 60 * 60 * 1000)) {
    return { error: "تعداد ثبت‌نام‌ها زیاد است؛ کمی بعد دوباره امتحان کنید" };
  }

  const email = parsed.data.email.toLowerCase();
  const exists = await db.user.findUnique({ where: { email } });
  if (exists) return { fields: { email: "این ایمیل قبلاً ثبت شده است" } };

  const user = await db.user.create({
    data: {
      name: parsed.data.name,
      email,
      passwordHash: hashPassword(parsed.data.password),
      phone: parsed.data.phone || null,
      role: "CLIENT",
    },
  });

  await createSession(user.id);
  redirect("/account");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}
