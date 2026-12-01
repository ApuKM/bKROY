"use server";

import { revalidatePath } from "next/cache";
import { serverMutation } from "../core/server";

export const createProduct = async (newProduct) => {
  return serverMutation("/api/products", newProduct);
};

export const updateProduct = async (id, updatedData) => {
  const result = serverMutation(`/api/products/${id}`, updatedData, "PATCH");
  revalidatePath("/dashboard/seller/my-products");
  return result;
};

export const deleteProduct = async (id) => {
  const result = serverMutation(`/api/products/${id}`, null, "DELETE");
  revalidatePath("/dashboard/seller/my-products");
  return result;
};

//Admin
export const toggleProductFeature = async (productId, isFeatured) => {
  const result = await serverMutation(
    `/api/admin/products/${productId}/feature`,
    { isFeatured },
    "PATCH",
  );
  revalidatePath("/dashboard/admin/manage-products");
  revalidatePath("/"); // Also refresh the homepage so the featured section updates instantly
  return result;
};

export const deleteProductAdmin = async (productId) => {
  const result = await serverMutation(
    `/api/admin/products/${productId}`,
    null,
    "DELETE",
  );
  revalidatePath("/dashboard/admin/manage-products");
  return result;
};
