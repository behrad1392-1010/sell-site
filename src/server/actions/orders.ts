// اکشن‌های سفارش — ثبت سفارش چندمرحله‌ای، پیام پروژه، نظر و به‌روزرسانی پروفایل
// همه با اعتبارسنجی سمت سرور و کنترل مالکیت (کاربر فقط دادهٔ خودش را می‌بیند)
"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { db } from "@/server/db";
import { orderSchema, reviewSchema, fieldErrors } from "@/server/validation";
import { getSessionUser } from "@/server/auth";
import { logActivity } from "@/server/activity";
import { TRACKING_PREFIX } from "@/lib/constants";
import { hashPassword } from "@/server/auth";

export type OrderFormState = {
  ok?: boolean;
  error?: string;
  fields?: Record<string, string>;
  code?: string;
};

/** کد پیگیری یکتا: ORD-7K2M9Q */
function makeTrackingCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // بدون I/O/0/1 برای خوانایی
  let out = "";
  const bytes = randomBytes(6);
  for (let i = 0; i < 6; i++) out += alphabet[bytes[i] % alphabet.length];
  return TRACKING_PREFIX + out;
}

async function uniqueTrackingCode(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    const code = makeTrackingCode();
    const exists = await db.order.findUnique({ where: { code } });
    if (!exists) return code;
  }
  throw new Error("code generation failed");
}

// ── ۱) ثبت سفارش از فرم ۶ مرحله‌ای ──
export async function createOrderAction(
  _prev: OrderFormState,
  formData: FormData
): Promise<OrderFormState> {
  const raw = {
    fullName: String(formData.get("fullName") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    contact: String(formData.get("contact") ?? "").trim(),
    phone: String(formData.get("phone") ?? "").trim(),
    siteType: String(formData.get("siteType") ?? ""),
    features: formData.getAll("features").map(String).filter(Boolean),
    customFeatures: String(formData.get("customFeatures") ?? "").trim(),
    designStyle: String(formData.get("designStyle") ?? ""),
    designNotes: String(formData.get("designNotes") ?? "").trim(),
    referenceLinks: String(formData.get("referenceLinks") ?? "").trim(),
    budget: String(formData.get("budget") ?? ""),
    timeline: String(formData.get("timeline") ?? ""),
    notes: String(formData.get("notes") ?? "").trim(),
  };

  const parsed = orderSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "بعضی اطلاعات ناقص یا نادرست است؛ مرحلهٔ موردنظر را بررسی کن.",
      fields: fieldErrors(parsed.error),
    };
  }

  const user = await getSessionUser();

  try {
    const code = await uniqueTrackingCode();
    const order = await db.order.create({
      data: {
        code,
        userId: user?.id ?? null,
        ...parsed.data,
        features: JSON.stringify(parsed.data.features),
        status: "REGISTERED",
      },
    });

    await db.orderStatusHistory.create({
      data: { orderId: order.id, status: "REGISTERED", actorId: user?.id ?? null },
    });

    if (user) {
      await db.notification.create({
        data: {
          userId: user.id,
          title: "سفارش ثبت شد",
          body: `کد پیگیری سفارش شما: ${code}`,
        },
      });
    }

    await logActivity({
      action: "ORDER_CREATED",
      target: code,
      actorId: user?.id ?? null,
      actorName: user?.name ?? parsed.data.fullName,
      meta: { siteType: parsed.data.siteType, budget: parsed.data.budget },
    });

    revalidatePath("/account/orders");
    return { ok: true, code };
  } catch {
    return { ok: false, error: "ثبت سفارش ممکن نشد؛ دوباره تلاش کن." };
  }
}

// ── ۲) ارسال پیام مشتری در صفحهٔ سفارش ──
export type MessageState = { ok?: boolean; error?: string; fields?: Record<string, string> };

export async function sendOrderMessageAction(
  _prev: MessageState,
  formData: FormData
): Promise<MessageState> {
  const orderId = String(formData.get("orderId") ?? "");
  const body = String(formData.get("body") ?? "").trim();

  if (body.length < 2) return { ok: false, fields: { body: "متن پیام را بنویسید" } };
  if (body.length > 2000) return { ok: false, fields: { body: "پیام خیلی بلند است" } };

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "برای ارسال پیام وارد شوید" };

  const order = await db.order.findUnique({ where: { id: orderId } });
  if (!order) return { ok: false, error: "سفارش پیدا نشد" };

  // کنترل مالکیت: فقط صاحب سفارش یا مدیر
  const isOwner = order.userId === user.id;
  const isAdmin = user.role === "ADMIN";
  if (!isOwner && !isAdmin) return { ok: false, error: "دسترسی غیرمجاز" };
  if (order.archived) return { ok: false, error: "این سفارش بایگانی شده است" };

  try {
    await db.orderMessage.create({
      data: {
        orderId: order.id,
        senderId: user.id,
        senderRole: isAdmin ? "ADMIN" : "CLIENT",
        body,
      },
    });

    // اگر مشتری است، به مدیر اعلان بده و بالعکس
    const targetUserId = isAdmin
      ? order.userId
      : (
          await db.user.findFirst({
            where: { role: "ADMIN" },
            select: { id: true },
          })
        )?.id;
    if (targetUserId) {
      await db.notification.create({
        data: {
          userId: targetUserId,
          title: "پیام جدید در سفارش",
          body: `${order.code}: ${body.slice(0, 60)}`,
        },
      });
    }

    revalidatePath(`/account/orders/${order.id}`);
    return { ok: true };
  } catch {
    return { ok: false, error: "ارسال پیام ممکن نشد" };
  }
}

// ── ۳) ثبت نظر پس از تحویل پروژه ──
export type ReviewState = { ok?: boolean; error?: string; fields?: Record<string, string> };

export async function submitReviewAction(
  _prev: ReviewState,
  formData: FormData
): Promise<ReviewState> {
  const orderId = String(formData.get("orderId") ?? "");
  const text = String(formData.get("text") ?? "").trim();
  const rating = Number(formData.get("rating") ?? 0);
  const name = String(formData.get("name") ?? "").trim();

  const parsed = reviewSchema.safeParse({ name, rating, text, projectTitle: "" });
  if (!parsed.success) {
    return { ok: false, fields: fieldErrors(parsed.error) };
  }

  const user = await getSessionUser();
  if (!user) return { ok: false, error: "برای ثبت نظر وارد شوید" };

  const order = await db.order.findUnique({ where: { id: orderId } });
  if (!order || order.userId !== user.id) return { ok: false, error: "دسترسی غیرمجاز" };
  if (order.status !== "DELIVERED") {
    return { ok: false, error: "نظر فقط پس از تحویل پروژه قابل ثبت است" };
  }

  const already = await db.review.findFirst({
    where: { userId: user.id, projectTitle: order.code },
  });
  if (already) return { ok: false, error: "برای این سفارش قبلاً نظر ثبت کرده‌اید" };

  try {
    await db.review.create({
      data: {
        name: parsed.data.name,
        rating: parsed.data.rating,
        text: parsed.data.text,
        projectTitle: order.code,
        userId: user.id,
        status: "PENDING",
      },
    });
    await logActivity({
      action: "REVIEW_SUBMITTED",
      target: order.code,
      actorId: user.id,
      actorName: user.name,
    });
    revalidatePath(`/account/orders/${order.id}`);
    return { ok: true };
  } catch {
    return { ok: false, error: "ثبت نظر ممکن نشد" };
  }
}

// ── ۴) به‌روزرسانی پروفایل ──
export type ProfileState = { ok?: boolean; error?: string; fields?: Record<string, string> };

export async function updateProfileAction(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "لطفاً وارد شوید" };

  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();

  if (name.length < 2) return { ok: false, fields: { name: "نام را وارد کنید" } };
  if (phone && !/^[0-9+\-\s]{8,20}$/.test(phone)) {
    return { ok: false, fields: { phone: "شماره تماس معتبر نیست" } };
  }

  try {
    await db.user.update({ where: { id: user.id }, data: { name, phone: phone || null } });
    await logActivity({ action: "PROFILE_UPDATED", actorId: user.id, actorName: user.name });
    revalidatePath("/account");
    return { ok: true };
  } catch {
    return { ok: false, error: "ذخیره ناموفق بود" };
  }
}

// ── ۵) تغییر رمز عبور ──
export async function changePasswordAction(
  _prev: ProfileState,
  formData: FormData
): Promise<ProfileState> {
  const user = await getSessionUser();
  if (!user) return { ok: false, error: "لطفاً وارد شوید" };

  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");

  if (next.length < 8) {
    return { ok: false, fields: { next: "رمز جدید حداقل ۸ نویسه باشد" } };
  }

  const dbUser = await db.user.findUnique({ where: { id: user.id } });
  if (!dbUser) return { ok: false, error: "کاربر پیدا نشد" };

  const { verifyPassword } = await import("@/server/auth");
  if (!verifyPassword(current, dbUser.passwordHash)) {
    return { ok: false, fields: { current: "رمز فعلی درست نیست" } };
  }

  try {
    await db.user.update({
      where: { id: user.id },
      data: { passwordHash: hashPassword(next) },
    });
    await logActivity({ action: "PASSWORD_CHANGED", actorId: user.id, actorName: user.name });
    return { ok: true };
  } catch {
    return { ok: false, error: "تغییر رمز ممکن نشد" };
  }
}
