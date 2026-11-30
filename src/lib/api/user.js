import { serverFetch } from "../core/server";

export const getBuyerProfile = async () => {
  try {
    return await serverFetch(`/api/buyer/profile`);
  } catch (error) {
    console.error("Failed to fetch buyer profile:", error);
    return null;
  }
};

export const getSellerProfile = async () => {
  try {
    return await serverFetch(`/api/seller/profile`);
  } catch (error) {
    console.error("Failed to fetch buyer profile:", error);
    return null;
  }
};

//Admin
export const getAllUsers = async () => {
  try {
    return await serverFetch(`/api/admin/users`);
  } catch (error) {
    return [];
  }
};
