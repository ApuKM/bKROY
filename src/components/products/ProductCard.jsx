"use client";

import React from "react";
import { FiTag, FiTool } from "react-icons/fi";
import { Card, Chip, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const productId = product?._id?.$oid || product?._id;
  const mainImage = product?.image?.[0] || "/placeholder-image.jpg";

  // Dynamic stock logic
  const isOutOfStock = product?.stockQuantity === 0;
  const isLowStock = product?.stockQuantity > 0 && product?.stockQuantity <= 3;

  return (
    <Link href={`/products/${productId}`}>
      <Card className="group w-full max-w-md overflow-hidden rounded-2xl border border-white/5 bg-[#18181b] font-sans text-white shadow-lg transition-all duration-300 hover:border-[#0A7C6E]/40 hover:shadow-2xl hover:shadow-[#0A7C6E]/10">
        {/* 1. Top Image Section with Zoom Effect */}
        <div className="relative h-56 w-full overflow-hidden bg-zinc-900">
          <Image
            src={mainImage}
            alt={product?.title || "Product image"}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Subtle Gradient Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-linear-to-t from-[#18181b] via-[#18181b]/10 to-transparent opacity-90" />

          {/* Dynamic Status Badges */}
          {isOutOfStock ? (
            <Chip
              className="absolute left-3 top-3 border-none bg-red-500/90 text-white shadow-sm backdrop-blur-md"
              size="sm"
              radius="md"
            >
              Sold Out
            </Chip>
          ) : isLowStock ? (
            <Chip
              className="absolute left-3 top-3 border-none bg-orange-500/90 text-white shadow-sm backdrop-blur-md"
              size="sm"
              radius="md"
            >
              Only {product?.stockQuantity} Left
            </Chip>
          ) : null}

          {/* Floating Price Tag */}
          <div className="absolute bottom-4 left-5 flex items-center">
            <span className="rounded-xl bg-[#0A7C6E] px-4 py-1.5 text-lg font-bold text-white shadow-[0_4px_12px_rgba(10,124,110,0.5)]">
              ৳ {product?.price?.toLocaleString() || 0}
            </span>
          </div>
        </div>

        {/* 2. Content Area */}
        <Card.Content className="px-5 pb-2 pt-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-medium text-zinc-400">
              By{" "}
              <span className="text-zinc-200">
                {product?.sellerInfo?.name || "Unknown Seller"}
              </span>
            </p>
            <h3 className="line-clamp-1 text-xl font-bold leading-tight tracking-tight text-white transition-colors group-hover:text-[#0A7C6E] capitalize">
              {product?.title}
            </h3>
          </div>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {product?.description}
          </p>

          {/* Property Tags */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Chip
              variant="flat"
              size="sm"
              className="border border-white/5 bg-white/5 text-zinc-300 capitalize"
            >
              {product?.category}
            </Chip>
            <Chip
              variant="flat"
              size="sm"
              className="border border-white/5 bg-white/5 text-zinc-300 capitalize"
            >
              {product?.condition}
            </Chip>
          </div>
        </Card.Content>

        {/* 3. Action Footer */}
        <Card.Footer className="px-5 pb-5 pt-2">
          <Button className="w-full border border-white/10 bg-white/5 font-medium text-white transition-all duration-300 group-hover:border-[#0A7C6E] group-hover:bg-[#0A7C6E] group-hover:shadow-[0_0_20px_rgba(10,124,110,0.3)]">
            View Item Details
          </Button>
        </Card.Footer>
      </Card>
    </Link>
  );
}
