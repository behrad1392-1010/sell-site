"use client";

// پارالاکس ملایم با حرکت ماوس — با رعایت prefers-reduced-motion و غیرفعال در موبایل
import { useEffect, useRef, type ReactNode } from "react";

export function Parallax({ children, strength = 14 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;
        el.style.setProperty("--px", `${(-dx * strength).toFixed(2)}px`);
        el.style.setProperty("--py", `${(-dy * strength).toFixed(2)}px`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      style={{ transform: "translate3d(var(--px, 0), var(--py, 0), 0)", transition: "transform .5s cubic-bezier(.22,1,.36,1)" }}
    >
      {children}
    </div>
  );
}
