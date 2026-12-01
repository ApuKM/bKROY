"use client";

import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function OrdersBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
        
        <XAxis 
          dataKey="name" 
          stroke="#71717a" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
          dy={10} 
        />
        
        <YAxis 
          stroke="#71717a" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
        />
        
        <Tooltip
          cursor={{ fill: "rgba(255,255,255,0.03)" }}
          contentStyle={{ 
            backgroundColor: "#18181b", 
            border: "1px solid rgba(255,255,255,0.1)", 
            borderRadius: "12px", 
            color: "#fff" 
          }}
          itemStyle={{ color: "#0A7C6E", fontWeight: "bold" }}
          formatter={(value) => [value, "Total Orders"]}
        />
        
        {/* Subtle animation and rounded tops for a modern feel */}
        <Bar 
          dataKey="orders" 
          fill="#0A7C6E" 
          radius={[6, 6, 0, 0]} 
          maxBarSize={60} 
          animationDuration={1500}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}