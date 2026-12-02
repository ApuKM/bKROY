import { getUserSession } from "@/lib/core/session";
import { redirect } from "next/navigation";
import {
  FiClock,
  FiBox,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
} from "react-icons/fi";
import { getAdminOverviewStats } from "@/lib/api/orders";
import OrderBarChartWrapper from "./components/OrderBarChartWrapper";

export const metadata = {
  title: "Overview | Admin Dashboard",
};

export default async function AdminOverviewPage() {
  const user = await getUserSession();
  if (!user || user.role !== "admin") redirect("/auth/login");

  // Fetch real data from MongoDB
  const { statuses, chartData } = await getAdminOverviewStats();

  // Configuration mapping for the 5 dynamic status cards
  const kpiCards = [
  {
    title: "Pending",
    value: statuses.pending,
    icon: FiClock,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
  },
  {
    title: "Processing",
    value: statuses.processing,
    icon: FiBox,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "Shipped",
    value: statuses.shipped,
    icon: FiTruck,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    title: "Delivered",
    value: statuses.delivered,
    icon: FiCheckCircle,
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    title: "Cancelled",
    value: statuses.cancelled,
    icon: FiXCircle,
    color: "text-red-500",
    bg: "bg-red-50",
  },
];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Platform Overview</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Live order fulfillment and volume metrics.
        </p>
      </div>

      {/* Dynamic Status KPI Cards (5 Columns) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpiCards.map((kpi, i) => (
          <div
            key={i}
            className="border border-white/10 bg-zinc-950 p-2 md:p-4 rounded-2xl flex items-center gap-4 transition-transform hover:scale-[1.02]"
          >
            <div
              className={`flex h-10 w-10 md:h-12 md:w-12 shrink items-center justify-center rounded-xl ${kpi.bg} ${kpi.color}`}
            >
              <kpi.icon size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-zinc-400 uppercase">
                {kpi.title}
              </p>
              <h3 className="text-2xl font-bold text-white truncate">
                {kpi.value.toLocaleString()}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* 6-Month Orders Chart (Full Width) */}
      <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl flex flex-col h-[450px]">
        <h2 className="text-lg font-semibold text-white mb-6">
          Order Volume (Last 6 Months)
        </h2>
        <div className="flex-1 min-h-0">
          <OrderBarChartWrapper data={chartData} />
        </div>
      </div>
    </div>
  );
}
