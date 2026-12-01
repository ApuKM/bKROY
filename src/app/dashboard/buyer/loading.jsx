// app/dashboard/buyer/loading.jsx
import React from "react";
import { Card } from "@heroui/react";

export default function BuyerDashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Header Skeleton */}
      <Card className="border border-white/5 bg-zinc-950">
        <Card.Content className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
          <div className="w-full">
            <div className="h-8 w-64 rounded-md bg-zinc-800 mb-4"></div>
            <div className="h-4 w-96 max-w-full rounded-md bg-zinc-800/60"></div>
          </div>
          <div className="h-10 w-40 rounded-xl bg-zinc-800 md:ml-auto"></div>
        </Card.Content>
      </Card>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border border-white/5 bg-zinc-950">
            <Card.Content className="p-4">
              <div className="flex flex-col items-center">
                {/* Icon box */}
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-800/80"></div>
                {/* Title */}
                <div className="h-3 w-24 rounded-md bg-zinc-800 my-4"></div>
                {/* Value */}
                <div className="h-8 w-16 rounded-md bg-zinc-700"></div>
              </div>
            </Card.Content>
          </Card>
        ))}
      </div>

      {/* Orders Section Skeleton */}
      <div className="space-y-6">
        <Card className="border border-white/5 bg-zinc-950">
          <Card.Header className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between border-b border-white/5">
            <div className="w-full text-left">
              <div className="h-6 w-32 rounded-md bg-zinc-800 mb-2"></div>
              <div className="h-3 w-64 max-w-full rounded-md bg-zinc-800/60"></div>
            </div>
            {/* Search Input Box */}
            <div className="h-10 w-full md:w-64 rounded-lg bg-zinc-800/80"></div>
          </Card.Header>

          {/* Orders List Skeleton inside the card */}
          <div className="p-6 space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 rounded-xl border border-zinc-800/50 bg-zinc-900/30"
              >
                <div className="flex items-center gap-4">
                  {/* Image/Avatar placeholder */}
                  <div className="h-12 w-12 rounded-lg bg-zinc-800"></div>
                  <div>
                    <div className="h-4 w-40 rounded-md bg-zinc-800 mb-2"></div>
                    <div className="h-3 w-24 rounded-md bg-zinc-800/60"></div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className="h-4 w-20 rounded-md bg-zinc-700"></div>
                  <div className="h-6 w-24 rounded-full bg-zinc-800/80"></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
