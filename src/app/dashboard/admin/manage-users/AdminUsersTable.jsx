"use client";

import React, { useState } from "react";
import {
  Table,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  Chip,
} from "@heroui/react";
import { FiChevronDown, FiShield, FiUser } from "react-icons/fi";
import { toast } from "@heroui/react";
import { updateUserStatus } from "@/lib/actions/user";
import { Label } from "@heroui/react";

const statusColorMap = {
  active: "text-green-400",
  suspended: "text-yellow-400",
  banned: "text-red-400",
};

export default function AdminUsersTable({ initialUsers }) {
  const [users, setUsers] = useState(initialUsers);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (userId, newStatus) => {
    setIsUpdating(true);
    // Optimistic Update
    setUsers((prev) =>
      prev.map((u) => (u._id === userId ? { ...u, status: newStatus } : u)),
    );

    try {
      await updateUserStatus(userId, newStatus);
      toast.success(`User updated to ${newStatus}`);
    } catch (error) {
      toast.warning("Failed to update user");
      setUsers(initialUsers); // Revert
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 p-0">
      <Table className="w-full">
        <Table.ScrollContainer>
          <Table.Content
            aria-label="Manage Users"
            className="min-w-[800px] w-full text-left"
          >
            <Table.Header className="border-b border-white/5 bg-zinc-900/50">
              <Table.Column
                isRowHeader
                className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400"
              >
                USER INFO
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                ROLE
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                JOINED
              </Table.Column>
              <Table.Column className="py-4 px-4 text-xs font-semibold tracking-wider text-zinc-400">
                ACCOUNT STATUS
              </Table.Column>
            </Table.Header>
            <Table.Body>
              {users.map((user) => (
                <Table.Row
                  key={user._id}
                  className="border-b border-white/5 hover:bg-white/[0.02] last:border-none"
                >
                  <Table.Cell className="px-4 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">
                        {user.name || "Unknown"}
                      </span>
                      <span className="text-xs text-zinc-500">
                        {user.email}
                      </span>
                    </div>
                  </Table.Cell>

                  <Table.Cell className="px-4 py-4">
                    <div className="flex items-center gap-2 text-sm text-zinc-300 capitalize">
                      {user.role === "admin" ? (
                        <FiShield className="text-[#0A7C6E]" />
                      ) : (
                        <FiUser />
                      )}
                      {user.role}
                    </div>
                  </Table.Cell>

                  <Table.Cell className="px-4 py-4 text-sm text-zinc-400">
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "N/A"}
                  </Table.Cell>

                  <Table.Cell className="px-4 py-4">
                    {user.role === "admin" ? (
                      <Chip
                        size="sm"
                        color="success"
                        variant="flat"
                        className="border-none"
                      >
                        Active Admin
                      </Chip>
                    ) : (
                      <Dropdown>
                        <Button
                          variant="tertiary"
                          size="sm"
                          className={`capitalize font-medium text-green-400 ${statusColorMap[user.status]}`}
                          disabled={isUpdating}
                        >
                          {user.status || "active"}
                          <FiChevronDown />
                        </Button>

                        <Dropdown.Popover className="bg-zinc-900 border border-white/10 min-w-30">
                          <Dropdown.Menu
                            onAction={(key) =>
                              handleStatusChange(user._id, key)
                            }
                          >
                            <Dropdown.Item
                              id="active"
                              textValue="Active"
                              className="text-zinc-300 hover:text-white"
                            >
                              <Label>Active</Label>
                            </Dropdown.Item>

                            <Dropdown.Item
                              id="suspended"
                              textValue="Suspend"
                              className="text-warning-500"
                            >
                              <Label>Suspend</Label>
                            </Dropdown.Item>

                            <Dropdown.Item
                              id="banned"
                              textValue="Ban Permanently"
                              variant="danger"
                              className="text-danger-500"
                            >
                              <Label>Ban Permanently</Label>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown.Popover>
                      </Dropdown>
                    )}
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}
