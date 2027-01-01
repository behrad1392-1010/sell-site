"use client";

// سیستم Toast — عملیات موفق/ناموفق برای کل اپ
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastKind = "success" | "error" | "info";
type ToastItem = { id: number; message: string; kind: ToastKind };

const ToastCtx = createContext<{
  toast: (message: string, kind?: ToastKind) => void;
}>({ toast: () => {} });

export function useToast() {
  return useContext(ToastCtx);
}

const icons = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const tones = {
  success: "border-teal/50 bg-[#e8fbf8] text-ink",
  error: "border-coral/50 bg-[#fff0ec] text-ink",
  info: "border-line bg-[#fffdf8] text-ink",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);

  const remove = useCallback((id: number) => {
    setItems((list) => list.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message: string, kind: ToastKind = "success") => {
      const id = ++seq.current;
      setItems((list) => [...list, { id, message, kind }]);
      setTimeout(() => remove(id), 4200);
    },
    [remove]
  );

  return (
    <ToastCtx.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 left-1/2 z-[100] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2"
      >
        {items.map((t) => {
          const Icon = icons[t.kind];
          return (
            <div
              key={t.id}
              role="status"
              className={cn(
                "flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium shadow-[var(--shadow-lift)]",
                "animate-[fadeUp_0.35s_cubic-bezier(0.22,1,0.36,1)_both]",
                tones[t.kind]
              )}
            >
              <Icon size={18} className="mt-0.5 shrink-0" aria-hidden />
              <span className="flex-1 leading-7">{t.message}</span>
              <button
                type="button"
                onClick={() => remove(t.id)}
                aria-label="بستن پیام"
                className="rounded-full p-1 text-muted transition hover:bg-ink/5 hover:text-ink"
              >
                <X size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}
