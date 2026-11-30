"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const requestWithdrawal = async (data) => {
  const result = await serverMutation(
    `/api/seller/wallet/withdraw`,
    data,
    "POST",
  );
  revalidatePath("/dashboard/seller/wallet"); // Refresh data instantly
  return result;
};

//Admin
export const processWithdrawalRequest = async (requestId, status) => {
  const result = await serverMutation(
    `/api/admin/withdrawals/${requestId}`,
    { status },
    "PATCH",
  );
  revalidatePath("/dashboard/admin/payouts"); // Refresh the admin UI instantly
  return result;
};
