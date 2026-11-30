import { Skeleton } from "@heroui/react";

export default function UsersLoadingSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header Skeleton */}
      <div>
        <Skeleton className="w-64 h-8 rounded-lg bg-white/5" />
        <Skeleton className="w-96 h-4 rounded-lg bg-white/5 mt-2" />
      </div>

      {/* Table Skeleton */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        {/* Fake Header Row */}
        <div className="h-12 bg-zinc-900/50 border-b border-white/5" />

        {/* Fake Data Rows */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-4 border-b border-white/5"
          >
            <div className="flex gap-4 items-center">
              <Skeleton className="w-10 h-10 rounded-full bg-white/5" />
              <div className="space-y-2">
                <Skeleton className="w-32 h-4 rounded-lg bg-white/5" />
                <Skeleton className="w-24 h-3 rounded-lg bg-white/5" />
              </div>
            </div>
            <Skeleton className="w-16 h-6 rounded-full bg-white/5" />
            <Skeleton className="w-24 h-8 rounded-lg bg-white/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
