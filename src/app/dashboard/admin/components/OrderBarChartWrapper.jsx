"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@heroui/react";

const OrderBarChart = dynamic(() => import("./OrderBarChart"), {
  ssr: false,
  loading: () => (
    <Skeleton className="w-full h-full rounded-lg bg-zinc-900/50" />
  ),
});

export default function OrderBarChartWrapper(props) {
  return <OrderBarChart {...props} />;
}