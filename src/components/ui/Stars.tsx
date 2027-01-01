// نمایش امتیاز ستاره‌ای
import { Star } from "lucide-react";

export function Stars({ value, size = 16 }: { value: number; size?: number }) {
  const full = Math.round(value);
  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`امتیاز ${value} از ۵`}
      role="img"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden
          className={i < full ? "fill-coral text-coral" : "text-line"}
          strokeWidth={1.8}
        />
      ))}
    </span>
  );
}
