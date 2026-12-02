import { serverFetch } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export const getProducts = async (filters) => {
  const params = new URLSearchParams();

  if (filters.searchQuery) params.append("searchQuery", filters.searchQuery);
  if (filters.category && filters.category !== "All") {
    // Transform "Home & Living" -> "home-living", "Electronics" -> "electronics", etc.
    const formattedCategory = filters.category
      .toLowerCase()
      .replace(" & ", "-") // Replace the ampersand and surrounding spaces with a dash
      .replace(/\s+/g, "-"); // Replace any remaining spaces with a dash

    params.append("category", formattedCategory);
  }
  if (filters.sort) params.append("sort", filters.sort);

  // NEW: Append Pagination Parameters
  if (filters.page) params.append("page", filters.page.toString());
  if (filters.limit) params.append("perPage", filters.limit.toString());

  const queryString = params.toString();
  const url = queryString ? `/api/products?${queryString}` : "/api/products";
  return serverFetch(url);
};

export const getFeaturedProducts = async () => {
  return serverFetch(`/api/products/featured`);
};

export const getProductById = async (id) => {
  return serverFetch(`/api/products/${id}`);
};

export const getProductsOfSeller = async (sellerId) => {
  if (!sellerId) return [];
  return serverFetch(`/api/products/seller/${sellerId}`);
};

export async function getProductsByCategory(category) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/products/category/${category}`,
    { cache: "no-store" },
  );
  if (!res.ok) return { products: [] };
  return res.json();
}

//Admin
export const getAllAdminProducts = async () => {
  try {
    return await serverFetch(`/api/admin/products`);
  } catch (error) {
    return [];
  }
};
