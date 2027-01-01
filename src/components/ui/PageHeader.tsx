// تیتر صفحات داخلی با نانوبرد (breadcrumb)
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export type Crumb = { href?: string; label: string };

export function PageHeader({
  eyebrow,
  title,
  desc,
  crumbs,
  dark = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  crumbs?: Crumb[];
  dark?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "grain relative overflow-hidden pb-10 pt-9 md:pb-14 md:pt-12",
        dark && "dark-section !pb-12 !pt-12 md:!pb-16"
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[42rem] -translate-x-1/2 rounded-full bg-teal/10 blur-3xl"
      />

      <div className="container-x relative">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="مسیر صفحه" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-bold">
              {crumbs.map((c, i) => {
                const last = i === crumbs.length - 1;
                return (
                  <li key={c.label} className="flex items-center gap-1.5">
                    {c.href && !last ? (
                      <Link
                        href={c.href}
                        className={cn(
                          "transition hover:text-teal",
                          dark ? "text-ivory/60" : "text-muted"
                        )}
                      >
                        {c.label}
                      </Link>
                    ) : (
                      <span className={dark ? "text-ivory" : "text-ink"} aria-current={last ? "page" : undefined}>
                        {c.label}
                      </span>
                    )}
                    {!last && (
                      <ChevronLeft
                        size={13}
                        aria-hidden
                        className={dark ? "text-ivory/40" : "text-muted/60"}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12.5px] font-black",
              dark ? "border-teal/40 bg-teal/10 text-teal" : "border-line bg-white/70 text-ink-soft"
            )}
          >
            <span className={cn("size-1.5 rounded-full", dark ? "bg-teal" : "bg-coral")} aria-hidden />
            {eyebrow}
          </span>
        )}

        <h1
          className={cn(
            "mt-4 max-w-3xl text-[30px] font-black leading-[1.4] sm:text-4xl md:text-[44px] md:leading-[1.35]",
            dark && "text-ivory"
          )}
        >
          {title}
        </h1>

        {desc && (
          <p
            className={cn(
              "mt-4 max-w-2xl text-[15px] leading-8 md:text-base",
              dark ? "text-ivory/70" : "text-muted"
            )}
          >
            {desc}
          </p>
        )}

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
