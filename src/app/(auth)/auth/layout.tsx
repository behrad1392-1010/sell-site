// پوستهٔ ورود/ثبت‌نام — طراحی مینیمال و متمرکز
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grain relative flex min-h-[calc(100vh-68px)] items-center justify-center overflow-hidden px-4 py-14">
      {/* عناصر پس‌زمینهٔ تزئینی */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-teal/10 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-[float_9s_ease-in-out_infinite] absolute bottom-10 right-[8%] size-24 rounded-3xl border border-line bg-white/60"
      />
      <div
        aria-hidden
        className="animate-[float_11s_ease-in-out_infinite_reverse] absolute top-24 left-[7%] size-16 rotate-12 rounded-2xl bg-coral/15"
      />

      <div className="relative w-full max-w-[26rem]">
        <Link
          href="/"
          className="mb-5 flex items-center justify-center gap-2 text-sm font-bold text-muted transition hover:text-ink"
        >
          بازگشت به صفحه اصلی
        </Link>
        {children}
      </div>
    </div>
  );
}
