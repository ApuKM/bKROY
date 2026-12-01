import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import AdminProductsTable from "./AdminProductsTable";
import { Suspense } from "react";
import AdminProductsSkeleton from "../components/ProductsSkeleton";
import { getAllAdminProducts } from "@/lib/api/products";

export const metadata = {
  title: "Manage Products | Admin Dashboard",
};

export default async function AdminManageProductsPage() {
  const user = await getUserSession();
  if (!user || user.role !== "admin") redirect("/auth/login");

  const productsPromise = getAllAdminProducts();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Manage Products</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Monitor sales, manually feature items, and moderate listings.
        </p>
      </div>

      {/* 2. Suspend the client component while the promise resolves */}
      <Suspense fallback={<AdminProductsSkeleton />}>
        <AdminProductsTable productsPromise={productsPromise} />
      </Suspense>
    </div>
  );
}
