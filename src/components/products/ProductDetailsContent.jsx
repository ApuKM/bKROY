import React from "react";
import Link from "next/link";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import WishlistButton from "./WishListButton";
import { getProductById } from "@/lib/api/products";
import { getUserSession } from "@/lib/core/session";
import { getWishListOfBuyer } from "@/lib/api/orders";
import {
  FiTag,
  FiTool,
  FiBox,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiPhone,
  FiMail,
  FiShoppingCart,
  FiShield,
  FiChevronRight,
  FiHome,
} from "react-icons/fi";

// --- Helper Functions ---
const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// Extracts key-value pairs from descriptions (e.g., "Color: Sky Blue") for a cleaner UI
const parseDescription = (description) => {
  if (!description || description === "null") return { specs: [], text: "" };

  const lines = description.split("\n");
  const specs = [];
  const textLines = [];

  lines.forEach((line) => {
    // Check if line looks like a specification (contains a colon and isn't too long)
    if (line.includes(":") && line.length < 150) {
      const [key, ...rest] = line.split(":");
      specs.push({ key: key.trim(), value: rest.join(":").trim() });
    } else if (line.trim().length > 0) {
      textLines.push(line.trim());
    }
  });

  return { specs, text: textLines.join("\n\n") };
};

export default async function ProductDetailsContent({ paramsPromise }) {
  const { id } = await paramsPromise;

  const [product, user] = await Promise.all([
    getProductById(id),
    getUserSession(),
  ]);

  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#09090b] text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Product Not Found</h2>
          <p className="text-zinc-500">
            This listing may have been removed or is unavailable.
          </p>
        </div>
      </div>
    );
  }

  // Role and Ownership Checks
  const isSellerRole = user?.role === "seller";
  const isProductOwner = user?.id === product.sellerInfo?.userId;

  // Show active purchase buttons ONLY if they are logged in as a buyer/admin, AND are not the owner
  const showPurchaseActions =
    user && (user.role === "buyer" || user.role === "admin") && !isProductOwner;

  // Track if the user is unauthenticated so we can show a login prompt
  const isUnauthenticated = !user;

  // Check if the product is in the wishlist
  let initialIsSaved = false;
  if (user?.id && showPurchaseActions) {
    try {
      const userWishlist = await getWishListOfBuyer(user.id);
      initialIsSaved = userWishlist.some(
        (item) => item.productId === id || item._id === id,
      );
    } catch (error) {
      console.error("Failed to fetch wishlist status:", error);
    }
  }

  const isAvailable =
    product?.status === "available" && product?.stockQuantity > 0;
  const isLowStock = isAvailable && product?.stockQuantity <= 3;
  const { specs, text: descriptionText } = parseDescription(
    product?.description,
  );

  return (
    <div className="min-h-screen bg-[#09090b] py-8 px-4 font-sans text-white  lg:px-6">
      <div className="mx-auto max-w-6xl">
        {/* --- Breadcrumbs --- */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-zinc-500">
          <Link
            href="/"
            className="hover:text-white transition-colors  items-center gap-1 hidden sm:flex"
          >
            <FiHome size={14} /> Home
          </Link>
          <FiChevronRight size={14} />
          <Link
            href={`/category/${product?.category}`}
            className="hover:text-white transition-colors capitalize"
          >
            {product?.category}
          </Link>
          <FiChevronRight size={14} />
          <span className="text-zinc-300 truncate max-w-[200px] sm:max-w-xs">
            {product?.title}
          </span>
        </nav>

        {/* --- 1. Header Section --- */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#18181b] p-6 shadow-2xl sm:p-10">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[#0A7C6E] opacity-5 blur-[100px]" />

          <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div>
              <h1 className="mb-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl leading-tight capitalize">
                {product?.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-zinc-400">
                <span className="font-medium text-zinc-300 flex items-center gap-1">
                  Sold by {product?.sellerInfo?.name}
                  <FiCheckCircle className="text-green-500" size={14} />
                </span>
                <span>•</span>
                <span className="rounded-md bg-[#0A7C6E]/10 px-3 py-1 text-sm font-medium text-[#0A7C6E] capitalize">
                  {product?.category}
                </span>
              </div>
            </div>

            <div className="flex w-full flex-col md:w-auto md:items-end">
              <div className="rounded-xl border border-[#0A7C6E]/20 bg-[#0A7C6E]/10 px-6 py-3 text-2xl md:text-3xl font-bold text-[#0A7C6E]">
                ৳ {product?.price?.toLocaleString("en-IN")}
              </div>
              <p className="mt-3 flex items-center justify-center gap-1 text-xs text-zinc-500 md:justify-end">
                <FiClock /> Posted{" "}
                {formatDate(product?.createdAt?.$date || product?.createdAt)}
              </p>
            </div>
          </div>

          {/* --- 2. Quick Info Badges --- */}
          <div className="mt-10 grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-8 md:grid-cols-4">
            <div className="flex flex-col gap-1 rounded-xl border border-zinc-800/50 bg-[#27272a]/50 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <FiTag className="text-[#0A7C6E]" /> Category
              </div>
              <div className="font-medium capitalize">{product?.category}</div>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-zinc-800/50 bg-[#27272a]/50 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <FiTool className="text-[#0A7C6E]" /> Condition
              </div>
              <div className="font-medium capitalize">
                {product?.condition?.replace("-", " ")}
              </div>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-zinc-800/50 bg-[#27272a]/50 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <FiBox className="text-[#0A7C6E]" /> Stock
              </div>
              <div className="font-medium">
                {product?.stockQuantity} Unit(s)
              </div>
            </div>

            <div className="flex flex-col gap-1 rounded-xl border border-zinc-800/50 bg-[#27272a]/50 p-4">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <FiCalendar className="text-[#0A7C6E]" /> Listed On
              </div>
              <div className="font-medium">
                {formatDate(product?.createdAt?.$date || product?.createdAt)}
              </div>
            </div>
          </div>
        </div>

        {/* --- 3. Main Content Area --- */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left Column (Images & Description) */}
          <div className="flex flex-col space-y-8 lg:col-span-2">
            <section className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#18181b]">
              <ProductImageGallery images={product?.image} />
            </section>

            <section className="space-y-6">
              <h2 className="flex items-center gap-2 text-xl font-bold">
                <div className="h-6 w-1.5 rounded-full bg-[#0A7C6E]"></div>
                Product Overview
              </h2>

              <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 sm:p-8">
                {/* Dynamic Specifications Table */}
                {specs.length > 0 && (
                  <div className="mb-8">
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                      Specifications
                    </h3>
                    <div className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 sm:gap-x-8">
                      {specs.map((spec, index) => (
                        <div
                          key={index}
                          className="flex justify-between border-b border-zinc-800/60 pb-2 text-sm"
                        >
                          <span className="text-zinc-400 capitalize">
                            {spec.key}
                          </span>
                          <span className="font-medium text-zinc-200 text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Standard Text Description */}
                <div>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                    Details
                  </h3>
                  {descriptionText ? (
                    <div className="whitespace-pre-wrap leading-relaxed text-zinc-300">
                      {descriptionText}
                    </div>
                  ) : (
                    <p className="italic text-zinc-500">
                      No additional details provided.
                    </p>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Column (Sidebar: Action & Seller Info) */}
          <div className="space-y-6">
            {/* 1. Action Card for AUTHENTICATED BUYERS */}
            {showPurchaseActions && (
              <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 sticky top-24">
                <h3 className="mb-4 border-b border-zinc-800/60 pb-4 text-lg font-bold">
                  Purchase Order
                </h3>

                {isAvailable ? (
                  <div className="space-y-3">
                    <Link
                      href={`/products/${product?._id || id}/checkout`}
                      className="block w-full"
                    >
                      <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A7C6E] py-4 px-4 font-bold text-white shadow-[0_0_15px_rgba(10,124,110,0.2)] transition-all hover:bg-[#08685d] hover:shadow-[0_0_25px_rgba(10,124,110,0.4)]">
                        <FiShoppingCart size={20} />
                        Order Now
                      </button>
                    </Link>

                    {isLowStock && (
                      <p className="text-center text-sm font-medium text-orange-400 animate-pulse">
                        Only {product.stockQuantity} left in stock - order soon.
                      </p>
                    )}
                  </div>
                ) : (
                  <button
                    disabled
                    className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-zinc-800/50 py-4 px-4 font-bold text-zinc-500"
                  >
                    <FiShoppingCart size={20} />
                    Out of Stock
                  </button>
                )}

                <div className="mt-4">
                  <WishlistButton
                    userStatus={user?.status}
                    productId={product?._id}
                    userId={user?.id}
                    initialIsSaved={initialIsSaved}
                  />
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500 bg-zinc-900/50 py-3 rounded-lg border border-zinc-800/50">
                  <FiShield className="text-green-500" size={16} />
                  Secure transaction via bKroy guarantees.
                </div>
              </div>
            )}

            {/* 2. Action Card for UNAUTHENTICATED USERS */}
            {isUnauthenticated && (
              <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6 sticky top-24 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800/80 text-zinc-400">
                  <FiShoppingCart size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">
                  Want to buy this?
                </h3>
                <p className="mb-6 text-sm text-zinc-400">
                  Please log in to your account to place an order or add this
                  item to your wishlist.
                </p>
                <Link href="/auth/login" className="block w-full">
                  <button className="w-full rounded-xl bg-[#0A7C6E] py-3.5 font-bold text-white transition-all hover:bg-[#08685d]">
                    Login to Order
                  </button>
                </Link>
                <div className="mt-4 text-sm text-zinc-500">
                  Dont have an account?{" "}
                  <Link
                    href="/auth/register"
                    className="text-[#0A7C6E] hover:underline"
                  >
                    Sign up
                  </Link>
                </div>
              </div>
            )}

            {/* 3. Seller Management Alert (If they are the owner) */}
            {isProductOwner && (
              <div className="rounded-2xl border border-blue-900/50 bg-blue-900/10 p-6">
                <h3 className="mb-2 text-lg font-bold text-blue-400">
                  Your Listing
                </h3>
                <p className="mb-4 text-sm text-blue-200/70">
                  You are viewing your own product listing.
                </p>
                <Link href={`/dashboard/seller/my-products`}>
                  <button className="w-full rounded-xl bg-blue-600/20 border border-blue-500/30 py-3 font-medium text-blue-400 hover:bg-blue-600/30 transition-colors">
                    Edit Product
                  </button>
                </Link>
              </div>
            )}

            {/* 4. Seller Information Card */}
            <div className="rounded-2xl border border-zinc-800 bg-[#18181b] p-6">
              <h3 className="mb-6 border-b border-zinc-800/60 pb-4 text-lg font-bold">
                Seller Information
              </h3>

              <ul className="mb-8 space-y-4 text-sm text-zinc-300">
                <li className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0A7C6E]/20 text-xl font-bold text-[#0A7C6E]">
                    {product?.sellerInfo?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-base font-medium text-white">
                      {product?.sellerInfo?.name}
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full w-fit">
                      <FiCheckCircle size={12} /> Verified Member
                    </div>
                  </div>
                </li>
              </ul>

              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${product?.sellerInfo?.phone}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-[#27272a] py-3.5 px-4 font-medium text-white transition-all hover:border-zinc-500 hover:bg-[#3f3f46]"
                >
                  <FiPhone size={18} />
                  {product?.sellerInfo?.phone || "Reveal Number"}
                </a>
                <a
                  href={`mailto:${product?.sellerInfo?.email}?subject=Inquiry about ${product?.title} on bKroy`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-[#27272a] py-3.5 px-4 font-medium text-white transition-all hover:border-zinc-500 hover:bg-[#3f3f46]"
                >
                  <FiMail size={18} />
                  Email Seller
                </a>
              </div>
            </div>

            {/* 5. Status Card */}
            <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-[#27272a]/30 p-4">
              <span className="text-sm text-zinc-400">Listing Status</span>
              <span
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${
                  isAvailable
                    ? "border-green-500/20 bg-green-500/10 text-green-400"
                    : "border-red-500/20 bg-red-500/10 text-red-400"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isAvailable ? "animate-pulse bg-green-500" : "bg-red-500"
                  }`}
                ></span>
                {isAvailable ? "Available" : "Sold Out"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
