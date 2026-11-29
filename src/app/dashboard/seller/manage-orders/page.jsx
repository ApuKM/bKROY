
import { redirect } from "next/navigation";
import { FiPackage } from "react-icons/fi";
import SellerOrdersTable from "./SellerOrdersTable";
import { getUserSession } from "@/lib/core/session";
import { getOrdersOfSeller } from "@/lib/api/orders";

export const metadata = {
  title: "Manage Orders | Seller Dashboard",
};

export default async function SellerOrdersPage() {
  const user = await getUserSession();

  if (!user || user.role !== "seller") {
    redirect("/auth/login");
  }

  const orders = await getOrdersOfSeller();

  // Quick analytics for the header
  const pendingOrders = orders.filter(o => o.orderStatus === "pending" || !o.orderStatus).length;

  return (
    <div className="space-y-6">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-950 border border-white/10 p-6 md:p-8 rounded-2xl shadow-xl">
        <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Manage Orders
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Track fulfillment and update shipping statuses.
            </p>
        </div>
        
        {/* Urgent Action Metric */}
        <div className="flex flex-col items-start md:items-end">
          <span className="text-sm font-medium text-zinc-500">Action Required</span>
          <span className="text-2xl font-bold text-orange-500">
            {pendingOrders} <span className="text-sm font-medium text-zinc-400">Pending</span>
          </span>
        </div>
      </div>

      {/* Orders Table */}
      <SellerOrdersTable initialOrders={orders} />
      
    </div>
  );
}