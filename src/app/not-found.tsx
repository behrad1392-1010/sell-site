// صفحهٔ 404 اختصاصی
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center gap-5 py-20 text-center">
      <span className="num text-8xl font-black text-ink/10">404</span>
      <h1 className="text-2xl font-black md:text-3xl">صفحه‌ای که دنبالش بودی پیدا نشد</h1>
      <p className="max-w-md text-[15px] leading-8 text-muted">
        ممکن است آدرس را اشتباه وارد کرده باشید یا صفحه جابه‌جا شده باشد.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          بازگشت به صفحه اصلی
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          تماس با ما
        </Link>
      </div>
    </div>
  );
}
