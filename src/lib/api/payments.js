import { serverFetch } from "../core/server";

export const getPaymentHistory = async (buyerId) => {
  if (!buyerId) return [];
  try {
    return await serverFetch(`/api/transactions?buyerId=${buyerId}`);
  } catch (error) {
    console.error("Failed to fetch payment history:", error);
    return [];
  }
};