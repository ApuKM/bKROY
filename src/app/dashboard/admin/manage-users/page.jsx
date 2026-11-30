
import { redirect } from "next/navigation";
import AdminUsersTable from "./AdminUsersTable";
import { getUserSession } from "@/lib/core/session";
import { getAllUsers } from "@/lib/api/user";

export const metadata = {
  title: "Manage Users | Admin Dashboard",
};

export default async function AdminUsersPage() {
  const user = await getUserSession();

  if (!user || user.role !== "admin") redirect("/auth/login");

  const users = await getAllUsers();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Manage Users</h1>
        <p className="mt-1 text-sm text-zinc-400">
          View, suspend, or ban buyers and sellers on the platform.
        </p>
      </div>

      <AdminUsersTable initialUsers={users} />
    </div>
  );
}
