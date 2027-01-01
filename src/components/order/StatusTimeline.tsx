// نمایش وضعیت سفارش — برچسب رنگی + تایم‌لاین ۱۲ مرحله‌ای
import { cn } from "@/lib/utils";
import { ORDER_STATUSES, STATUS_LABEL, STATUS_TONE } from "@/lib/constants";
import { Check, Clock } from "lucide-react";

const TONE_CLASS: Record<string, string> = {
  neutral: "border-line bg-ivory-deep/70 text-ink-soft",
  info: "border-teal/50 bg-teal/12 text-teal-deep",
  success: "border-emerald-600/40 bg-emerald-500/12 text-emerald-700",
  warning: "border-amber-500/50 bg-amber-400/15 text-amber-700",
  danger: "border-coral/50 bg-coral/12 text-coral-deep",
};

export function StatusBadge({ status, size = "md" }: { status: string; size?: "sm" | "md" }) {
  const tone = STATUS_TONE[status] ?? "neutral";
  const label = STATUS_LABEL[status] ?? status;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-black",
        TONE_CLASS[tone] ?? TONE_CLASS.neutral,
        size === "sm" ? "px-2.5 py-0.5 text-[11.5px]" : "px-3.5 py-1 text-[12.5px]"
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-70" aria-hidden />
      {label}
    </span>
  );
}

/** تایم‌لاین وضعیت‌ها — تا وضعیت فعلی کامل، بعدی‌ها کم‌رنگ */
export function StatusTimeline({
  current,
  history,
}: {
  current: string;
  history: { status: string; note?: string | null; createdAt: Date }[];
}) {
  const currentIdx = ORDER_STATUSES.findIndex((s) => s.key === current);
  const isCancelled = current === "CANCELLED";
  const lastByStatus = new Map<string, { note?: string | null; createdAt: Date }>();
  for (const h of history) lastByStatus.set(h.status, h);

  const flow = isCancelled ? ORDER_STATUSES.filter((s) => s.key !== "CANCELLED") : ORDER_STATUSES;

  return (
    <ol className="relative space-y-0">
      {flow.map((s, i) => {
        const done = !isCancelled && i <= currentIdx;
        const isCurrent = s.key === current;
        const info = lastByStatus.get(s.key);
        const last = i === flow.length - 1;
        return (
          <li key={s.key} className="relative flex gap-4 pb-6 last:pb-0">
            {!last && (
              <span
                aria-hidden
                className={cn(
                  "absolute right-[15px] top-8 h-[calc(100%-2rem)] w-0.5",
                  done ? "bg-teal" : "bg-line"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 grid size-8 shrink-0 place-items-center rounded-full border-2 bg-white",
                done ? "border-teal" : "border-line",
                isCurrent && "shadow-[0_0_0_4px_rgba(0,201,183,0.2)]"
              )}
              aria-hidden
            >
              {done ? (
                <Check size={14} strokeWidth={3} className="text-teal-deep" />
              ) : (
                <Clock size={13} className="text-muted" />
              )}
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn("text-[14.5px] font-black", !done && "text-muted")}>
                  {s.label}
                </span>
                {isCurrent && <StatusBadge status={s.key} size="sm" />}
              </div>
              {info && (
                <p className="mt-1 text-[12.5px] text-muted">
                  {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(
                    info.createdAt
                  )}
                  {info.note ? ` — ${info.note}` : ""}
                </p>
              )}
            </div>
          </li>
        );
      })}
      {isCancelled && (
        <li className="flex gap-4 border-t border-line pt-5">
          <span className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-coral bg-coral/10" aria-hidden>
            <span className="text-[13px] font-black text-coral-deep">✕</span>
          </span>
          <div>
            <span className="text-[14.5px] font-black text-coral-deep">لغو شده</span>
            {lastByStatus.get("CANCELLED") && (
              <p className="mt-1 text-[12.5px] text-muted">
                {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(
                  lastByStatus.get("CANCELLED")!.createdAt
                )}
              </p>
            )}
          </div>
        </li>
      )}
    </ol>
  );
}
