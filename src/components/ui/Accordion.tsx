"use client";

// آکاردئون سؤالات متداول — باز/بسته شدن روان با رعایت دسترس‌پذیری کیبورد
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = { id?: string; question: string; answer: string };

export function Accordion({
  items,
  defaultOpen = -1,
  light = false,
}: {
  items: FaqItem[];
  defaultOpen?: number;
  light?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white/70">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.id ?? i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className={cn(
                "flex w-full items-center justify-between gap-4 px-5 py-4.5 text-start transition md:px-6",
                isOpen ? "bg-teal/8" : "hover:bg-ink/4"
              )}
            >
              <span className="text-[15px] font-black leading-7 md:text-base">{item.question}</span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                  isOpen ? "rotate-45 border-teal bg-teal text-ink" : "border-line text-ink-soft"
                )}
                aria-hidden
              >
                <Plus size={16} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 pt-1 text-[14.5px] leading-8 text-muted md:px-6">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
