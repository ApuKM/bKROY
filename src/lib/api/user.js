import { serverFetch } from "../core/server";

export const getBuyerProfile = async () => {
  try {
    return await serverFetch(`/api/buyer/profile`);
  } catch (error) {
    console.error("Failed to fetch buyer profile:", error);
    return null;
  }
};