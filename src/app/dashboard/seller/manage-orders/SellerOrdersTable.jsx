"use client";

import React, { useState } from "react";
import { Table, Dropdown, Button } from "@heroui/react";
import { FiUser, FiMapPin } from "react-icons/fi";
import { toast } from "@heroui/react";
import { updateOrderStatus } from "@/lib/actions/orders";

const statusColorMap = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};
const availableStatuses = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export default function SellerOrdersTable({ initialOrders }) {
  const [orders, setOrders] = useState(initialOrders || []);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (orderId, newStatus) => {
    setIsUpdating(true);

    // Optimistic UI Update
    setOrders((prev) =>
      prev.map((o) =>
        o._id === orderId ? { ...o, orderStatus: newStatus } : o,
      ),
    );

    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success(`Order marked as ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
      // Revert if API fails
      setOrders(initialOrders);
    } finally {
      setIsUpdating(false);
    }
  };

  // Helper to render the content of each cell cleanly
  const renderCell = (order, columnKey) => {
    switch (columnKey) {
      case "orderId":
        return (
          <div className="flex flex-col">
            <span className="text-sm font-bold text-zinc-200">
              {order.productId?.substring(0, 8).toUpperCase() || "N/A"}
            </span>
            <span className="font-mono text-tiny text-zinc-500">
              ID: {order._id?.substring(0, 10)}...
            </span>
          </div>
        );
      case "buyer":
        return (
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <FiUser className="text-[#0A7C6E]" />{" "}
              {order.buyerInfo?.name || "Unknown"}
            </div>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <FiMapPin /> {order.buyerInfo?.email || "No email"}
            </div>
          </div>
        );
      case "status":
        return (
          <Dropdown>
            <Button
              variant="outline"
              size="sm"
              className={`capitalize font-medium  ${statusColorMap[order.orderStatus]}`}
              disabled={isUpdating}
            >
              {order.orderStatus || "pending"}
            </Button>
            <Dropdown.Popover>
              <Dropdown.Menu
                onAction={(key) => handleStatusChange(order._id, key)}
              >
                {availableStatuses.map((status) => (
                  <Dropdown.Item
                    key={status}
                    id={status}
                    className="capitalize text-zinc-300 hover:text-white"
                  >
                    {status}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        );
      case "date":
        return (
          <div className="text-sm text-zinc-400">
            {order.createdAt
              ? new Date(order.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Unknown Date"}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-0">
      <Table className="w-full">
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Seller Orders Table"
            className="min-w-[800px] w-full text-left"
          >
            <Table.Header className="border-b border-white/5 bg-zinc-900/50">
              <Table.Column
                isRowHeader
                className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400"
              >
                ITEM / ORDER ID
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                BUYER INFO
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                DATE PLACED
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                FULFILLMENT STATUS
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {orders.length === 0 ? (
                <Table.Row>
                  <Table.Cell
                    colSpan={4}
                    className="py-12 text-center text-zinc-500"
                  >
                    You dont have any orders yet.
                  </Table.Cell>
                </Table.Row>
              ) : (
                // Use standard React map instead of the old render props
                orders.map((item) => (
                  <Table.Row
                    key={item._id}
                    className="group border-b border-white/5 hover:bg-white/[0.02] last:border-none"
                  >
                    <Table.Cell className="px-4 py-4">
                      {renderCell(item, "orderId")}
                    </Table.Cell>
                    <Table.Cell className="px-4 py-4">
                      {renderCell(item, "buyer")}
                    </Table.Cell>
                    <Table.Cell className="px-4 py-4">
                      {renderCell(item, "date")}
                    </Table.Cell>
                    <Table.Cell className="px-4 py-4">
                      {renderCell(item, "status")}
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
