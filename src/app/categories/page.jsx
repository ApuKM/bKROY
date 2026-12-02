// app/categories/page.jsx
import Link from "next/link";
import { Suspense } from "react";
import { CategorySkeleton, ProductGridSkeleton } from "./Skeleton";
import {  getProductsByCategory } from "@/lib/api/products";
import ProductCard from "@/components/products/ProductCard";

// Helper functions to fetch data 
async function getCategories() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`, {
    cache: "no-store",
  });
  if (!res.ok) return [];
  return res.json();
}

// Sub-component: Fetches and renders the category buttons
async function CategoryList({ selectedCategory }) {
  const categories = await getCategories();

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {categories.map((cat) => {
        const isActive = selectedCategory === cat.name;
        return (
          <Link
            key={cat.name}
            href={`/categories?searchQuery=${cat.name}`}
            scroll={false} // Prevents page from jumping to top
            className={`px-6 py-3 rounded-xl border transition-all ${
              isActive
                ? "bg-[#0A7C6E]/20 border-[#0A7C6E] text-[#0A7C6E] font-bold"
                : "bg-[#18181b] border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white font-medium"
            }`}
          >
            <span className="capitalize">{cat.name.replace("-", " ")}</span>
          </Link>
        );
      })}
    </div>
  );
}

// Sub-component: Fetches and renders the products for the selected category
async function ProductList({ searchQuery }) {
  const { products } = await getProductsByCategory(searchQuery);

  if (products.length === 0) {
    return (
      <div className="text-center py-20 rounded-2xl border border-dashed border-zinc-800 bg-[#18181b] mt-8">
        <p className="text-zinc-500">
          No products available in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
        <h2 className="text-xl font-semibold text-white capitalize">
          {searchQuery.replace("-", " ")}
        </h2>
        <span className="text-sm text-zinc-500">
          {products.length} Items Found
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

// Main Page Component
export default async function CategoriesPage({ searchParams }) {
  const params = await searchParams;
  const selected = params?.searchQuery || null;

  return (
    <div className="min-h-screen bg-[#09090b] py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className=" text-2xl md:text-3xl font-bold text-white mb-8">
            Browse by Category
          </h1>

          {/* Wrap Categories in Suspense */}
          <Suspense fallback={<CategorySkeleton />}>
            <CategoryList selectedCategory={selected} />
          </Suspense>
        </div>

        {/* Wrap Products in Suspense (Only render if a category is selected) */}
        {selected ? (
          <Suspense key={selected} fallback={<ProductGridSkeleton />}>
            <ProductList searchQuery={selected} />
          </Suspense>
        ) : (
          <div className="text-center py-20 mt-8">
            <p className="text-zinc-500">
              Select a category above to view available products.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
