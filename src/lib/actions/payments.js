"use server";

export const requestWithdrawal = async (data) => {
  const result = await serverMutation(
    `/api/seller/wallet/withdraw`,
    data,
    "POST",
  );
  revalidatePath("/dashboard/seller/wallet"); // Refresh data instantly
  return result;
};
