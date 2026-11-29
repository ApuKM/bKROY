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

//Seller wallet/ withdrawals
export const getWalletStats = async () => {
  try {
    return await serverFetch(`/api/seller/wallet/stats`);
  } catch (error) {
    return {
      totalEarned: 0,
      availableBalance: 0,
      pendingWithdrawals: 0,
      completedWithdrawals: 0,
    };
  }
};

export const getWithdrawalHistory = async () => {
  try {
    return await serverFetch(`/api/seller/wallet/withdrawals`);
  } catch (error) {
    return [];
  }
};
