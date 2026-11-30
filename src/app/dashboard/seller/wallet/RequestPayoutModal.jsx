"use client";

import React, { useState } from "react";
import { Modal, Button, Input, Select, SelectItem } from "@heroui/react";
import { FiDollarSign, FiCreditCard } from "react-icons/fi";
import { toast } from "@heroui/react";
import { requestWithdrawal } from "@/lib/actions/payments";
import { Label } from "@heroui/react";
import { ListBox } from "@heroui/react";

export default function RequestPayoutModal({ availableBalance }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    amount: "",
    method: "bkash",
    accountDetails: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(formData.amount) > availableBalance) {
      return toast.warning("Amount exceeds available balance");
    }
    if (Number(formData.amount) < 500) {
      return toast.warning("Minimum withdrawal is ৳500");
    }

    setIsLoading(true);
    try {
      await requestWithdrawal(formData);
      toast.success("Payout request submitted!");
      setIsOpen(false);
      setFormData({ amount: "", method: "bkash", accountDetails: "" });
    } catch (error) {
      toast.warning("Failed to request payout");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button className="bg-[#0A7C6E] text-white hover:bg-[#08685d] font-bold shadow-[0_0_15px_rgba(10,124,110,0.3)]">
        Request Payout
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="bg-zinc-950 border border-white/10 text-white sm:max-w-[400px]">
            <form onSubmit={handleSubmit}>
              <Modal.CloseTrigger />

              <Modal.Header className="flex flex-col gap-1 border-b border-white/10 pb-4">
                <Modal.Heading className="text-lg font-semibold">
                  Request Withdrawal
                </Modal.Heading>
                <span className="text-xs text-zinc-400 font-normal">
                  Available to withdraw: ৳{availableBalance?.toLocaleString()}
                </span>
              </Modal.Header>

              <Modal.Body className="py-6 space-y-4">
                <div className="flex flex-col gap-1">
                  <Label htmlFor="amount">Amount (Minimun 500)</Label>
                  <Input
                    name="amount"
                    type="number"
                    placeholder="10000"
                    max={availableBalance}
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    variant="secondary"
                    required
                  />
                </div>

                <Select
                  className="w-full"
                  placeholder="Select a payment method"
                  value={formData.method}
                  onChange={(value) =>
                    // 'value' is directly the ID of the selected ListBox.Item (e.g., "bKash")
                    setFormData({ ...formData, method: value })
                  }
                >
                  <Label>Payment Method</Label>
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="bKash" textValue="bKash">
                        bKash(Personal)
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="nagad" textValue="nagad">
                        Nagad(Personal)
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="bank" textValue="bank">
                        Bank Transfer
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>

                <div className="flex flex-col gap-1">
                  <Label htmlFor="accountDetails">Account Details</Label>
                  <Input
                    name="accountDetails"
                    type="text"
                    placeholder="e.g. 017XXXXXXX or Bank details"
                    value={formData.accountDetails}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        accountDetails: e.target.value,
                      })
                    }
                    variant="secondary"
                    required
                  />
                </div>
              </Modal.Body>

              <Modal.Footer className="border-t border-white/10 pt-4">
                <Button
                  size="sm"
                  variant="danger-soft"
                  slot="close"
                  onPress={() => setIsOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  type="submit"
                  isLoading={isLoading}
                  className="bg-[#0A7C6E]/30 text-green-200 hover:bg-[#0A7C6E]/40"
                >
                  Submit Request
                </Button>
              </Modal.Footer>
            </form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
