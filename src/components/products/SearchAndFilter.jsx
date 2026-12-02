"use client";

import React, { useState } from "react";
import { FiSearch, FiGrid, FiX, FiChevronDown, FiLoader } from "react-icons/fi";
import { Select, Label, ListBox } from "@heroui/react";
import { useDebouncedCallback } from "use-debounce";

// Added isLoading prop so the parent can tell this component when the DB fetch is running
export default function SearchAndFilterBar({
  filters,
  onFilterChange,
  isLoading = false,
}) {
  const [localSearch, setLocalSearch] = useState(filters?.searchQuery || "");
  const [prevSearchQuery, setPrevSearchQuery] = useState(
    filters?.searchQuery || "",
  );

  // Local state to show spinner while the user is typing (during the 500ms debounce window)
  const [isTyping, setIsTyping] = useState(false);

  // Sync local state during render when URL/filters change externally
  if (filters?.searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(filters?.searchQuery || "");
    setLocalSearch(filters?.searchQuery || "");
  }

  const categories = [
    "All",
    "Electronics",
    "Vehicles",
    "Property",
    "Fashion",
    "Sports",
    "Home & Living",
  ];

  // 1. Create the debounced callback
  const debouncedSearch = useDebouncedCallback((value) => {
    onFilterChange({ searchQuery: value });
    setIsTyping(false); // Turn off typing spinner once the debounce fires
  }, 500);

  // 2. Handle input changes
  const handleInputChange = (e) => {
    const value = e.target.value;
    setLocalSearch(value);
    setIsTyping(true); // Turn on typing spinner instantly
    debouncedSearch(value);
  };

  const handleClear = () => {
    setLocalSearch("");
    onFilterChange({ searchQuery: "" });
  };

  // Determine if we should show the spinner (either waiting for debounce, or waiting for parent DB fetch)
  const showSpinner = isTyping || isLoading;

  return (
    <div className="bg-[#18181b] border border-zinc-800/80 rounded-2xl p-4 md:p-6 mb-8 shadow-xl">
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        {/* --- 1. Search Bar --- */}
        <div className="relative grow max-w-2xl">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <FiSearch className="text-zinc-500" size={18} />
          </div>

          <input
            type="text"
            name="searchQuery"
            value={localSearch}
            onChange={handleInputChange}
            placeholder="Search for laptops, bikes, phones..."
            className="w-full bg-[#27272a]/50 border border-zinc-700 text-white placeholder-zinc-500 text-sm rounded-xl pl-11 pr-10 py-3.5 focus:outline-none focus:border-[#0A7C6E] focus:ring-1 focus:ring-[#0A7C6E] transition-all duration-150"
          />

          {/* Dynamic Right Icon: Spinner OR Clear Button */}
          {showSpinner ? (
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#0A7C6E]">
              <FiLoader className="animate-spin" size={16} />
            </div>
          ) : localSearch ? (
            <button
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-zinc-400 hover:text-white"
            >
              <FiX size={16} />
            </button>
          ) : null}
        </div>

        {/* --- 2. Filters & Sorting Group --- */}
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <div className="relative">
            <div className="w-full sm:w-40">
              <Select
                value={filters.category}
                onChange={(val) => {
                  if (val) {
                    onFilterChange({ category: String(val) });
                  }
                }}
                placeholder="Category"
              >
                <Label className="sr-only">Category</Label>

                <Select.Trigger className="bg-[#27272a] border-none rounded-xl text-sm text-white w-full flex justify-between items-center px-3 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <FiGrid className="text-zinc-400" size={16} />
                    <Select.Value />
                  </div>
                  <Select.Indicator>
                    <FiChevronDown />
                  </Select.Indicator>
                </Select.Trigger>

                <Select.Popover className={"bg-zinc-800"}>
                  <ListBox className="p-1 outline-none">
                    {categories.map((cat) => (
                      <ListBox.Item
                        key={cat}
                        id={cat}
                        textValue={cat}
                        className="p-2 hover:bg-[#3f3f46] rounded-lg cursor-pointer text-sm text-white"
                      >
                        <Label className="cursor-pointer text-zinc-300">
                          {cat === "All" ? "All Categories" : cat}
                        </Label>
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
