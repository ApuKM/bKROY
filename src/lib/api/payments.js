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
      grossSales: 0,
      platformFees: 0,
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

//Admin stats
export const getPlatformStats = async () => {
  try {
    return await serverFetch(`/api/admin/stats`);
  } catch (error) {
    return {
      totalGrossVolume: 0,
      platformRevenue: 0,
      totalSellerLiabilities: 0,
    };
  }
};

export const getAllWithdrawalRequests = async () => {
  try {
    return await serverFetch(`/api/admin/withdrawals`);
  } catch (error) {
    return [];
  }
};

export const getRevenueChartData = async () => {
  try {
    return await serverFetch(`/api/admin/revenue-chart`);
  } catch (error) {
    return []; // Return empty array if request fails
  }
};
