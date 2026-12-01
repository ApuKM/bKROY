"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const updateBuyerProfile = async (profileData) => {
  const result = await serverMutation("/api/buyer/profile", profileData, "PUT");
  revalidatePath("/", "layout");
  return result;
};

export const updateSellerProfile = async (profileData) => {
  const result = await serverMutation(
    "/api/seller/profile",
    profileData,
    "PUT",
  );
  revalidatePath("/", "layout");
  return result;
};

//Admin
export const updateUserStatus = async (userId, status) => {
  const result = await serverMutation(
    `/api/admin/users/${userId}/status`,
    { status },
    "PATCH",
  );
  revalidatePath("/dashboard/admin/users");
  return result;
};
