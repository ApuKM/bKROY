"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@heroui/react";

const RevenueChart = dynamic(() => import("./RevenueChart"), {
  ssr: false,
  loading: () => (
    <Skeleton className="w-full h-full rounded-lg bg-zinc-900/50" />
  ),
});

export default function RevenueChartWrapper(props) {
  return <RevenueChart {...props} />;
}