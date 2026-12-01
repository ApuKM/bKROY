// app/dashboard/seller/loading.jsx
import React from "react";
import { Card } from "@heroui/react";

export default function SellerDashboardSkeleton() {
  // Pre-calculated static heights for the skeleton chart bars
  const barHeights = [45, 80, 30, 60, 95, 40, 70];

  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <Card className="border border-white/5 bg-zinc-950">
        <Card.Content className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div className="w-full">
            <div className="h-7 w-48 rounded-md bg-zinc-800 mb-3"></div>
            <div className="h-4 w-64 max-w-full rounded-md bg-zinc-800/60"></div>
          </div>
          <div className="h-10 w-48 rounded-xl bg-zinc-800 md:ml-auto"></div>
        </Card.Content>
      </Card>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border border-white/5 bg-zinc-950">
            <Card.Content className="p-4">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-800/80"></div>

                <div className="text-center flex flex-col items-center w-full">
                  <div className="h-4 w-28 rounded-md bg-zinc-800/60 mt-1 mb-3"></div>
                  <div className="h-10 w-32 rounded-md bg-zinc-700"></div>
                </div>
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>

      {/* Sales Analytics Chart Skeleton */}
      <Card className="border border-white/5 bg-zinc-950">
        <Card.Content className="p-6">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div className="h-6 w-40 rounded-md bg-zinc-800"></div>
              <div className="h-8 w-24 rounded-lg bg-zinc-800/60"></div>
            </div>

            <div className="h-[350px] w-full rounded-xl bg-zinc-800/40 border border-zinc-800/50 flex items-end justify-between p-4 px-8">
              {barHeights.map((height, index) => (
                <div
                  key={index}
                  className="w-8 md:w-16 bg-zinc-700/50 rounded-t-sm"
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
}
