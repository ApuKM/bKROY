"use client";

import React, { useState } from "react";
import { Table, Button, Chip } from "@heroui/react";
import { FiCheck, FiX } from "react-icons/fi";
import { toast } from "@heroui/react";
import { processWithdrawalRequest } from "@/lib/actions/payments";

export default function AdminPayoutsTable({ initialRequests }) {
  const [requests, setRequests] = useState(initialRequests || []);
  const [processingId, setProcessingId] = useState(null);

  const handleProcess = async (id, status) => {
    setProcessingId(id);

    // Optimistic Update
    setRequests((prev) =>
      prev.map((req) => (req._id === id ? { ...req, status } : req)),
    );

    try {
      await processWithdrawalRequest(id, status);
      toast.success(
        `Payout ${status === "Completed" ? "approved" : "rejected"}`,
      );
    } catch (error) {
      toast.error("Failed to process payout");
      setRequests(initialRequests); // Revert on failure
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-0">
      <Table className="w-full">
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Admin Payouts"
            className="min-w-[700px] w-full text-left"
          >
            <Table.Header className="border-b border-white/5 bg-zinc-900/50">
              <Table.Column
                isRowHeader
                className="py-4 px-4 text-xs font-semibold text-zinc-400"
              >
                DATE
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400">
                SELLER DETAILS
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400">
                AMOUNT & METHOD
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold text-zinc-400 text-right">
                ACTION
              </Table.Column>
            </Table.Header>

            <Table.Body>
              {requests.length === 0 ? (
                <Table.Row>
                  <Table.Cell
                    colSpan={4}
                    className="py-12 text-center text-zinc-500"
                  >
                    No pending requests.
                  </Table.Cell>
                </Table.Row>
              ) : (
                requests.map((req) => (
                  <Table.Row
                    key={req._id}
                    className="border-b border-white/5 hover:bg-white/[0.02] last:border-none"
                  >
                    <Table.Cell className="px-4 py-4 text-sm text-zinc-400">
                      {new Date(req.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-zinc-200">
                          Seller ID
                        </span>
                        <span className="text-xs text-zinc-500 font-mono">
                          {req.sellerId.substring(0, 8)}...
                        </span>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">
                          ৳ {req.amount.toLocaleString()}
                        </span>
                        <span className="text-xs text-zinc-400 capitalize">
                          {req.method} - {req.accountDetails}
                        </span>
                      </div>
                    </Table.Cell>

                    <Table.Cell className="px-4 py-4 text-right">
                      {req.status === "Pending" ? (
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                            isLoading={processingId === req._id}
                            onPress={() => handleProcess(req._id, "Rejected")}
                          >
                            <FiX />
                          </Button>
                          <Button
                            size="sm"
                            className="bg-[#0A7C6E]/20 text-[#0A7C6E] hover:bg-[#0A7C6E] hover:text-white transition-colors"
                            isLoading={processingId === req._id}
                            onPress={() => handleProcess(req._id, "Completed")}
                          >
                            <FiCheck />
                            Approve
                          </Button>
                        </div>
                      ) : (
                        <Chip
                          size="sm"
                          color={
                            req.status === "Completed" ? "success" : "danger"
                          }
                          variant="flat"
                          className="border-none"
                        >
                          {req.status}
                        </Chip>
                      )}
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
