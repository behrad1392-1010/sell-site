// اکشن ثبت پیام تماس — اعتبارسنجی سمت سرور + ذخیره در دیتابیس
"use server";

import { db } from "@/server/db";
import { contactSchema, fieldErrors } from "@/server/validation";
import { logActivity } from "@/server/activity";

export type ContactState = {
  ok?: boolean;
  error?: string;
  fields?: Record<string, string>;
  id?: string;
};

export async function contactAction(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    body: String(formData.get("body") ?? "").trim(),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, fields: fieldErrors(parsed.error), error: "لطفاً فیلدها را درست کن." };
  }

  try {
    const created = await db.contactMessage.create({ data: parsed.data });
    await logActivity({
      action: "CONTACT_MESSAGE",
      target: created.id,
      meta: { name: parsed.data.name, email: parsed.data.email },
    });
    return { ok: true, id: created.id };
  } catch {
    return { ok: false, error: "ثبت پیام ممکن نشد؛ دوباره تلاش کن." };
  }
}
