import { Skeleton } from "@heroui/react";

export default function AdminOverviewSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header Skeleton */}
      <div>
        <Skeleton className="w-64 h-8 rounded-lg bg-white/5" />
        <Skeleton className="w-96 h-4 rounded-lg bg-white/5 mt-2" />
      </div>

      {/* KPI Cards Skeleton (5 columns) */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-[104px] rounded-2xl bg-white/5" />
        ))}
      </div>

      {/* Chart Skeleton (Full width) */}
      <div className="border border-white/10 bg-zinc-950 p-6 rounded-2xl h-[450px] flex flex-col">
        <Skeleton className="w-64 h-6 rounded-lg bg-white/5 mb-6" />
        <Skeleton className="w-full flex-1 rounded-xl bg-white/5" />
      </div>
    </div>
  );
}
