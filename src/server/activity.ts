// ثبت لاگ فعالیت — برای پنل مدیریت (تاریخچهٔ اقدامات)
// خطا در لاگ‌نویسی هرگز نباید عملیات اصلی را از کار بیندازد.
import { db } from "@/server/db";

export type ActivityInput = {
  action: string; // مثلاً "ORDER_STATUS_CHANGED"
  target?: string; // شناسه یا عنوان هدف
  meta?: Record<string, unknown>;
  actorId?: string;
  actorName?: string;
};

export async function logActivity(input: ActivityInput): Promise<void> {
  try {
    await db.activityLog.create({
      data: {
        action: input.action,
        target: input.target ?? null,
        meta: input.meta ? JSON.stringify(input.meta) : null,
        actorId: input.actorId ?? null,
        actorName: input.actorName ?? "",
      },
    });
  } catch {
    // بی‌صدا رد می‌شویم — لاگ فرعی است
  }
}
