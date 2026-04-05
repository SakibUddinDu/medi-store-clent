"use client";

import { SlidersHorizontal } from "lucide-react";
import React from "react";
import SidebarCategories from "./SidebarCategories";
import PriceRanges from "./PriceRanges";
import Search from "./Search";
import { useSearchParams, usePathname, useRouter } from "next/navigation";

function Sidebar({
  categories,
}: {
  categories?: { id: string; name: string; icon: string }[];
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const inStock = searchParams.get("inStock") === "true";
  const sidebarOpen = searchParams.get("sidebar") === "open";

  const handleInStockChange = (checked: boolean) => {
    const params = new URLSearchParams(searchParams);
    if (checked) {
      params.set("inStock", "true");
    } else {
      params.delete("inStock");
    }
    replace(`${pathname}?${params.toString()}`);
  };

  const handleClearFilters = () => {
    replace(pathname);
  };

  return (
    <aside
      className={`lg:w-72 flex-shrink-0 ${sidebarOpen ? "block" : "hidden lg:block"}`}
    >
      <div className="card-elegant p-6 sticky top-24 animate-fade-in-left">
        <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </h3>

        {/* Search */}
        <Search />

        {/* Categories */}
        <SidebarCategories categories={categories} />

        {/* Price Range */}
        <PriceRanges />

        {/* In Stock */}
        <div className="mb-6">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded text-primary border-border focus:ring-primary/20"
              checked={inStock}
              onChange={(e) => handleInStockChange(e.target.checked)}
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              In Stock Only
            </span>
          </label>
        </div>

        {/* Clear Filters */}
        <button
          onClick={handleClearFilters}
          className="w-full py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
        >
          Clear All Filters
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
