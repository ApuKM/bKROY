import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import { FiTrendingUp, FiActivity, FiDollarSign } from "react-icons/fi";
import { getAllWithdrawalRequests, getPlatformStats, getRevenueChartData } from "@/lib/api/payments";
import AdminPayoutsTable from "./AdminPayoutsTable";
import RevenueChartWrapper from "./RevenueChartWrapper";

export const metadata = {
  title: "Admin Revenue & Payouts | bKroy",
};

export default async function AdminPayoutsPage() {
  const user = await getUserSession();

  if (!user || user.role !== "admin") redirect("/auth/login");

  // Fetch all secure data on the server before rendering the page
  const stats = await getPlatformStats();
  console.log("stats", stats);
  const requests = await getAllWithdrawalRequests();
  console.log("requests", requests);
  const chartData = await getRevenueChartData();
  console.log("chartData", chartData);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Platform Revenue & Payouts
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          Track commission earnings and manage seller withdrawals.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Platform Revenue (The 10% Cut) */}
        <div className="border border-[#0A7C6E]/30 bg-[#18181b] p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-[#0A7C6E]/10 blur-[30px]" />
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 mb-2">
            <FiTrendingUp className="text-[#0A7C6E]" /> Platform Revenue (10%)
          </div>
          <h2 className="text-4xl font-bold text-[#0A7C6E]">
            ৳ {stats?.platformRevenue?.toLocaleString() ?? 0}
          </h2>
        </div>

        {/* Gross Volume Processing */}
        <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 mb-2">
            <FiActivity /> Gross Volume Processed
          </div>
          <h2 className="text-3xl font-bold text-white">
            ৳ {stats?.totalGrossVolume?.toLocaleString() ?? 0}
          </h2>
        </div>

        {/* Total Seller Liabilities */}
        <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-400 mb-2">
            <FiDollarSign /> Owed to Sellers (90%)
          </div>
          <h2 className="text-3xl font-bold text-white">
            ৳ {stats?.totalSellerLiabilities?.toLocaleString() ?? 0}
          </h2>
        </div>
      </div>

      {/* Grid for Chart and Table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* 6-Month Revenue Chart (Spans 1 column on XL screens) */}
        <div className="xl:col-span-1 border border-white/10 bg-zinc-950 p-6 rounded-2xl h-[450px] flex flex-col">
          <h2 className="text-lg font-semibold text-white mb-6">
            Revenue Trend (Last 6 Months)
          </h2>
          <div className="flex-1 min-h-0">
            {/* Renders the Skeleton instantly, swaps to Chart when JS loads */}
            <RevenueChartWrapper chartData={chartData} />
          </div>
        </div>

        {/* Payouts Table (Spans 2 columns on XL screens) */}
        <div className="xl:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-white px-2">
            Withdrawal Requests
          </h2>
          {/* Renders data instantly from the server */}
          <AdminPayoutsTable initialRequests={requests} />
        </div>
      </div>
    </div>
  );
}
