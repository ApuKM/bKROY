import { redirect } from "next/navigation";
import { getUserSession } from "@/lib/core/session";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default async function DashboardLayout({ children }) {
  const user = await getUserSession();
  console.log("status", user.status)
  // Protect dashboard routes
  if (!user) {
    redirect("/auth/login");
  }
  if (user.status === "banned" || user.status === "suspended") {
    // Send them to the dedicated page
    redirect("/account-suspended");
  }

  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col lg:flex-row pt-16">
      {/* Fixed-width Sidebar pinned cleanly to the left */}
      <aside className="w-full lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-white/10 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] overflow-y-auto">
        <Sidebar role={user.role} userId={String(user.id)} />
      </aside>

      {/* Fluid Main Area with an inner max-width guard for ultrawide monitors */}
      <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-[1600px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
