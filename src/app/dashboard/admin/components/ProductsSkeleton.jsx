import { Skeleton } from "@heroui/react";

export default function AdminProductsSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
      {/* Table Header Skeleton */}
      <div className="flex h-14 items-center gap-4 border-b border-white/5 bg-zinc-900/50 px-6">
        <Skeleton className="h-4 w-24 rounded-md bg-white/5" />
        <Skeleton className="h-4 w-24 rounded-md bg-white/5 ml-auto" />
      </div>

      {/* Table Rows Skeleton */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between border-b border-white/5 p-4 last:border-none"
        >
          <div className="flex items-center gap-4">
            <Skeleton className="h-12 w-12 rounded-lg bg-white/5" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-48 rounded-md bg-white/5" />
              <Skeleton className="h-3 w-16 rounded-md bg-white/5" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Skeleton className="h-6 w-16 rounded-full bg-white/5" />
            <Skeleton className="h-6 w-10 rounded-full bg-white/5" />
            <Skeleton className="h-8 w-16 rounded-md bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
