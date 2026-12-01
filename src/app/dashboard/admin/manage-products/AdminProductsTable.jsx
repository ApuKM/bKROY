"use client";

import React, { use, useState, useOptimistic, startTransition } from "react";
import { Table, Button, Chip, Switch } from "@heroui/react";
import { FiTrash2, FiExternalLink } from "react-icons/fi";
import { toast, Link } from "@heroui/react";
import Image from "next/image";
import {
  deleteProductAdmin,
  toggleProductFeature,
} from "@/lib/actions/product";

export default function AdminProductsTable({ productsPromise }) {
  // 1. Unwrap the streaming promise
  const resolvedProducts = use(productsPromise);
  const [isProcessing, setIsProcessing] = useState(false);

  // 2. Replace useState/useEffect with useOptimistic
  const [optimisticProducts, addOptimisticUpdate] = useOptimistic(
    resolvedProducts,
    (currentState, optimisticValue) => {
      // Handle the "feature toggle" action
      if (optimisticValue.action === "toggle") {
        return currentState.map((p) =>
          p._id === optimisticValue.id
            ? { ...p, isFeatured: optimisticValue.newStatus }
            : p,
        );
      }
      // Handle the "delete" action
      if (optimisticValue.action === "delete") {
        return currentState.filter((p) => p._id !== optimisticValue.id);
      }
      return currentState;
    },
  );

  const handleToggleFeature = (id, currentStatus) => {
    const newStatus = !currentStatus;

    // 2. Wrap the optimistic update and async server call in startTransition
    startTransition(async () => {
      // Instantly update UI
      addOptimisticUpdate({ action: "toggle", id, newStatus });

      try {
        // Await the server action
        await toggleProductFeature(id, newStatus);
        toast.success(newStatus ? "Product featured!" : "Product un-featured");
      } catch (error) {
        toast.warning("Failed to update status");
      }
    });
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    setIsProcessing(true);

    // Instantly hide the product from the UI
    addOptimisticUpdate({ action: "delete", id });

    try {
      await deleteProductAdmin(id);
      toast.success("Product deleted");
    } catch (error) {
      toast.warning("Failed to delete product");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-0">
      <Table>
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Manage Products"
            className="min-w-[900px] w-full text-left"
          >
            <Table.Header className="border-b border-white/5 bg-zinc-900/50">
              <Table.Column
                isRowHeader
                className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400"
              >
                PRODUCT
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                SELLER
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                SALES & STOCK
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400 text-center">
                FEATURED
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400 text-right">
                ACTIONS
              </Table.Column>
            </Table.Header>
            <Table.Body>
              {optimisticProducts.length === 0 ? (
                <Table.Row>
                  <Table.Cell
                    colSpan={5}
                    className="py-12 text-center text-zinc-500"
                  >
                    No products found.
                  </Table.Cell>
                </Table.Row>
              ) : (
                optimisticProducts.map((product) => (
                  <Table.Row
                    key={product._id}
                    className="border-b border-white/5 hover:bg-white/[0.02] last:border-none"
                  >
                    <Table.Cell className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 shrink-0 rounded-lg bg-zinc-900 relative overflow-hidden border border-white/10">
                          <Image
                            src={product.image?.[0] || "/placeholder.jpg"}
                            alt={product.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-sm font-bold text-white truncate max-w-[200px] capitalize">
                            {product.title}
                          </span>
                          <span className="text-xs text-zinc-400">
                            ৳ {product.price?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-zinc-300">
                          {product.sellerDetails?.name ||
                            product.sellerInfo?.name}
                        </span>
                        <span className="text-xs text-zinc-500 font-mono">
                          ID: {product.sellerInfo?.userId?.substring(0, 8)}
                        </span>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <Chip
                          size="sm"
                          className={`${product.soldQuantity > 10 ? "bg-success-500/20 text-success-500" : "bg-white/5 text-zinc-400"} border-none h-6`}
                        >
                          {product.soldQuantity || 0} Sold
                        </Chip>
                        <span className="text-xs text-zinc-500">
                          {product.stockQuantity} in stock
                        </span>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4 text-center">
                      <Switch
                        isSelected={product.isFeatured || false}
                        onChange={() =>
                          handleToggleFeature(product._id, product.isFeatured)
                        }
                      >
                        <Switch.Content>
                          <Switch.Control className="group-data-[selected=true]:bg-[#0A7C6E]">
                            <Switch.Thumb />
                          </Switch.Control>
                        </Switch.Content>
                      </Switch>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/products/${product._id}`}
                          className=" p-3 bg-white/5 rounded-full text-zinc-300 hover:bg-white/10"
                        >
                          <Link.Icon />
                        </Link>
                        <Button
                          size="sm"
                          className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                          isLoading={isProcessing}
                          onPress={() => handleDelete(product._id)}
                        >
                          <FiTrash2 />
                        </Button>
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))
              )}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}
