// موکاپ مرورگر — پیش‌نمایش CSS از وب‌سایت‌ها (بدون تصویر، سبک و سریع)
// برای Hero، نمونه‌کارها و جزئیات خدمات استفاده می‌شود
import { cn } from "@/lib/utils";

export type MockVariant = "shop" | "corp" | "personal" | "blog" | "dash" | "landing";

function MiniSite({ variant }: { variant: MockVariant }) {
  if (variant === "shop") {
    return (
      <div className="grid gap-2 p-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-14 rounded bg-ink/80" />
          <div className="flex gap-1.5">
            <div className="h-2.5 w-7 rounded-full bg-ink/15" />
            <div className="h-2.5 w-7 rounded-full bg-ink/15" />
            <div className="h-4 w-9 rounded-full bg-teal" />
          </div>
        </div>
        <div className="mt-1 h-16 rounded-lg bg-gradient-to-l from-teal/25 to-coral/20" />
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-ink/8 bg-white p-1.5">
              <div className="mb-1 h-8 rounded bg-ink/8" />
              <div className="h-1.5 w-4/5 rounded bg-ink/15" />
              <div className="mt-1 h-2 w-1/2 rounded bg-teal/70" />
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (variant === "corp") {
    return (
      <div className="grid gap-2 p-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-16 rounded bg-ink/80" />
          <div className="flex gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-2 w-8 rounded-full bg-ink/12" />
            ))}
          </div>
        </div>
        <div className="mt-1 flex items-center gap-2 rounded-lg bg-ink/5 p-2.5">
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-3/4 rounded bg-ink/70" />
            <div className="h-1.5 w-full rounded bg-ink/15" />
            <div className="h-1.5 w-2/3 rounded bg-ink/15" />
            <div className="mt-1.5 h-4 w-16 rounded-full bg-teal" />
          </div>
          <div className="h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br from-teal/40 to-ink/20" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-9 rounded-md border border-ink/8 bg-white" />
          ))}
        </div>
      </div>
    );
  }
  if (variant === "personal") {
    return (
      <div className="grid place-items-center gap-2 p-4 text-center">
        <div className="size-10 rounded-full bg-gradient-to-br from-coral/70 to-teal/70" />
        <div className="h-2.5 w-24 rounded bg-ink/70" />
        <div className="h-1.5 w-32 rounded bg-ink/15" />
        <div className="flex gap-1.5">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="size-5 rounded-full border border-ink/10 bg-ink/5" />
          ))}
        </div>
        <div className="mt-1 h-7 w-24 rounded-full bg-ink" />
      </div>
    );
  }
  if (variant === "blog") {
    return (
      <div className="grid gap-2 p-3">
        <div className="h-3 w-20 rounded bg-ink/80" />
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex gap-2 rounded-md border border-ink/8 bg-white p-1.5">
            <div className="h-10 w-12 shrink-0 rounded bg-ink/10" />
            <div className="flex-1 space-y-1.5 pt-1">
              <div className="h-2 w-4/5 rounded bg-ink/60" />
              <div className="h-1.5 w-full rounded bg-ink/12" />
              <div className="h-1.5 w-2/3 rounded bg-ink/12" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (variant === "dash") {
    return (
      <div className="flex gap-2 p-3">
        <div className="w-10 shrink-0 space-y-1.5 rounded-md bg-ink/80 p-1.5">
          <div className="h-2 w-full rounded bg-teal" />
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-1.5 w-3/4 rounded bg-ivory/25" />
          ))}
        </div>
        <div className="flex-1 space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-7 rounded border border-ink/8 bg-white p-1">
                <div className="h-1.5 w-1/2 rounded bg-ink/15" />
                <div className="mt-1 h-2 w-2/3 rounded bg-teal/60" />
              </div>
            ))}
          </div>
          <div className="flex h-14 items-end gap-1 rounded border border-ink/8 bg-white p-1.5">
            {[40, 70, 55, 90, 65, 80, 50].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-teal/70 to-teal/30"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  // landing
  return (
    <div className="grid gap-2 p-3">
      <div className="flex items-center justify-between">
        <div className="h-3 w-12 rounded bg-ink/80" />
        <div className="h-4 w-14 rounded-full bg-ink" />
      </div>
      <div className="grid place-items-center gap-1.5 rounded-lg bg-gradient-to-b from-teal/15 to-transparent py-3">
        <div className="h-3 w-36 rounded bg-ink/75" />
        <div className="h-1.5 w-44 rounded bg-ink/20" />
        <div className="mt-1 flex gap-1.5">
          <div className="h-4 w-14 rounded-full bg-teal" />
          <div className="h-4 w-14 rounded-full border border-ink/20" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="h-8 rounded-md border border-ink/8 bg-white" />
        <div className="h-8 rounded-md border border-ink/8 bg-white" />
      </div>
    </div>
  );
}

export function BrowserMock({
  variant = "landing",
  url = "example.com",
  className,
  glow = false,
}: {
  variant?: MockVariant;
  url?: string;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line bg-[#fffdf8] shadow-[var(--shadow-card)]",
        glow && "ring-2 ring-teal/40",
        className
      )}
    >
      {/* نوار مرورگر */}
      <div className="flex items-center gap-2 border-b border-line bg-ivory-deep/70 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-2.5 rounded-full bg-coral/80" />
          <i className="size-2.5 rounded-full bg-[#ffd166]" />
          <i className="size-2.5 rounded-full bg-teal/80" />
        </span>
        <span
          dir="ltr"
          className="mx-auto flex h-5 max-w-[60%] items-center rounded-full bg-white px-3 text-[10px] text-muted"
        >
          {url}
        </span>
      </div>
      <MiniSite variant={variant} />
    </div>
  );
}
