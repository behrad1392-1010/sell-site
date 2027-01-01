"use client";

// دکمهٔ خروج — خروج از سشن و بازگشت به خانه
import { useTransition } from "react";
import { LogOut, Loader2 } from "lucide-react";
import { logoutAction } from "@/server/actions/auth";

export function LogoutButton() {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => logoutAction())}
      className="btn btn-ghost text-[13.5px]"
    >
      {pending ? (
        <Loader2 size={15} className="animate-spin" aria-hidden />
      ) : (
        <LogOut size={15} aria-hidden />
      )}
      خروج از حساب
    </button>
  );
}
