"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const updateBuyerProfile = async (profileData) => {
  const result = await serverMutation("/api/buyer/profile", profileData, "PUT");
  revalidatePath("/dashboard/buyer/profile"); 
  return result;
};