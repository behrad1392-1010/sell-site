// تیتر بخش‌ها — الگوی ثابت برای همهٔ بخش‌های صفحات
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  desc,
  align = "center",
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  align?: "center" | "start";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-3 md:mb-14",
        align === "center" ? "items-center text-center" : "items-start text-start",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12.5px] font-black tracking-wide",
            light
              ? "border-teal/40 bg-teal/10 text-teal"
              : "border-line bg-white/70 text-ink-soft"
          )}
        >
          <span className={cn("size-1.5 rounded-full", light ? "bg-teal" : "bg-coral")} aria-hidden />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "max-w-3xl text-[26px] font-black leading-[1.5] sm:text-3xl md:text-[40px] md:leading-[1.45]",
          light && "text-ivory"
        )}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={cn(
            "max-w-2xl text-[15px] leading-8 md:text-base",
            light ? "text-ivory/70" : "text-muted"
          )}
        >
          {desc}
        </p>
      )}
    </div>
  );
}
