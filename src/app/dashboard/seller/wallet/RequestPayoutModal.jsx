"use client";

import React, { useState } from "react";
import {
  Modal,
  Button,
  Input,
  Select,
  ListBox,
  Label,
  toast,
} from "@heroui/react";
import { requestWithdrawal } from "@/lib/actions/payments";

export default function RequestPayoutModal({ availableBalance = 0 }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    amount: "",
    method: "bKash", // Matches the ListBox id exactly
    accountDetails: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const withdrawAmount = Number(formData.amount);

    if (withdrawAmount > availableBalance) {
      return toast.warning("Amount exceeds available balance");
    }
    if (withdrawAmount < 500) {
      return toast.warning("Minimum withdrawal is ৳500");
    }

    setIsLoading(true);
    try {
      await requestWithdrawal(formData);
      toast.success("Payout request submitted!");
      setIsOpen(false);
      setFormData({ amount: "", method: "bKash", accountDetails: "" });
    } catch (error) {
      toast.warning("Failed to request payout");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button sits outside the Modal */}
      <Button
        onPress={() => setIsOpen(true)}
        className="bg-[#0A7C6E] text-white hover:bg-[#08685d] font-bold shadow-[0_0_15px_rgba(10,124,110,0.3)]"
      >
        Request Payout
      </Button>

      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Backdrop>
          <Modal.Container>
            <Modal.Dialog className="bg-zinc-950 border border-white/10 text-white sm:max-w-[400px]">
              <form onSubmit={handleSubmit}>
                <Modal.CloseTrigger onPress={() => setIsOpen(false)} />

                <Modal.Header className="flex flex-col gap-1 border-b border-white/10 pb-4">
                  <Modal.Heading className="text-lg font-semibold">
                    Request Withdrawal
                  </Modal.Heading>
                  <span className="text-xs text-zinc-400 font-normal">
                    Available to withdraw: ৳{availableBalance.toLocaleString()}
                  </span>
                </Modal.Header>

                <Modal.Body className="py-6 space-y-4">
                  <div className="flex flex-col gap-1">
                    <Label htmlFor="amount">Amount (Minimum 500)</Label>
                    <Input
                      name="amount"
                      type="number"
                      placeholder="10000"
                      min={500}
                      // Safely fall back to 0 to prevent HTML validation crashes
                      max={availableBalance > 0 ? availableBalance : 0}
                      value={formData.amount}
                      onChange={(e) =>
                        setFormData({ ...formData, amount: e.target.value })
                      }
                      variant="secondary"
                      required
                      disabled={availableBalance < 500}
                    />
                  </div>

                  <Select
                    className="w-full"
                    placeholder="Select a payment method"
                    value={formData.method}
                    onChange={(value) =>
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
                    onPress={() => setIsOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    type="submit"
                    isLoading={isLoading}
                    // Disable submission if they don't have enough balance
                    disabled={availableBalance < 500 || isLoading}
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
    </>
  );
}
