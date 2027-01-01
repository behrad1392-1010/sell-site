// نوار پیشرفت ۶ مرحله‌ای فرم سفارش
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export const STEP_LABELS = [
  "اطلاعات تماس",
  "نوع سایت",
  "امکانات",
  "سبک طراحی",
  "بودجه و زمان",
  "بررسی نهایی",
] as const;

export function StepProgress({
  current,
  maxVisited,
  onJump,
}: {
  current: number;
  maxVisited: number;
  onJump?: (step: number) => void;
}) {
  return (
    <nav aria-label="مراحل سفارش" className="mb-7">
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {STEP_LABELS.map((label, i) => {
          const state = i < current ? "done" : i === current ? "active" : "todo";
          const clickable = i <= maxVisited && i !== current && onJump;
          return (
            <li key={label} className="flex-1">
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onJump?.(i)}
                aria-current={i === current ? "step" : undefined}
                className={cn(
                  "group flex w-full flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-center transition",
                  clickable && "cursor-pointer hover:bg-ink/5",
                  !clickable && "cursor-default"
                )}
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-full border text-[12.5px] font-black transition-all duration-300",
                    state === "done" && "border-teal bg-teal text-ink",
                    state === "active" && "border-ink bg-ink text-teal shadow-[0_0_0_4px_rgba(0,201,183,0.25)]",
                    state === "todo" && "border-line bg-white text-muted"
                  )}
                  aria-hidden
                >
                  {state === "done" ? <Check size={15} strokeWidth={3} /> : new Intl.NumberFormat("fa-IR").format(i + 1)}
                </span>
                <span
                  className={cn(
                    "hidden text-[11.5px] font-black leading-4 sm:block",
                    state === "active" ? "text-ink" : state === "done" ? "text-teal-deep" : "text-muted"
                  )}
                >
                  {label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {/* نوار پیشرفت */}
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line" role="presentation">
        <div
          className="h-full rounded-full bg-gradient-to-l from-teal to-teal-deep transition-all duration-500"
          style={{ width: `${((current + 1) / STEP_LABELS.length) * 100}%` }}
        />
      </div>
    </nav>
  );
}
