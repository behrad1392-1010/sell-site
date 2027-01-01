// پوستهٔ پنل کاربری — نگهبان سمت سرور: فقط کاربر واردشده
import { redirect } from "next/navigation";
import { getSessionUser } from "@/server/auth";
import { db } from "@/server/db";
import { AccountNav } from "@/components/account/AccountNav";
import { LogoutButton } from "@/components/account/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/auth/login?next=/account");

  const full = await db.user.findUnique({
    where: { id: user.id },
    select: { name: true, email: true, role: true },
  });

  return (
    <div className="container-x py-9 md:py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[12.5px] font-black text-teal-deep">پنل کاربری</span>
          <h1 className="mt-1 text-2xl font-black md:text-3xl">
            سلام {full?.name ?? user.name} 👋
          </h1>
          <p className="mt-1.5 text-[13.5px] text-muted" dir="ltr" style={{ textAlign: "right" }}>
            {full?.email ?? user.email}
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="cut-card !p-3">
            <AccountNav />
          </div>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
