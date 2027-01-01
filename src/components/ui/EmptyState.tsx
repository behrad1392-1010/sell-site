// حالت خالی حرفه‌ای — برای بخش‌هایی که هنوز داده‌ای ندارند
import type { LucideIcon } from "lucide-react";
import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

export function EmptyState({
  icon: Icon = Inbox,
  title,
  desc,
  action,
  light = false,
  className,
}: {
  icon?: LucideIcon;
  title: string;
  desc?: string;
  action?: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed px-6 py-12 text-center",
        light ? "border-ivory/25 bg-ivory/5" : "border-line bg-white/50",
        className
      )}
    >
      <span
        className={cn(
          "grid size-14 place-items-center rounded-2xl",
          light ? "bg-ivory/10 text-teal" : "bg-ink/5 text-ink-soft"
        )}
      >
        <Icon size={24} aria-hidden />
      </span>
      <h3 className={cn("text-lg font-black", light && "text-ivory")}>{title}</h3>
      {desc && (
        <p className={cn("max-w-md text-sm leading-7", light ? "text-ivory/60" : "text-muted")}>
          {desc}
        </p>
      )}
      {action}
    </div>
  );
}
