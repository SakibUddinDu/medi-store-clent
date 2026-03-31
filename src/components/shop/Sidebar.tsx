"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import React, { useState } from "react";
import SidebarCategories from "./SidebarCategories";
import PriceRanges from "./PriceRanges";

function Sidebar() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <aside
      className={`lg:w-72 flex-shrink-0 ${isFilterOpen ? "block" : "hidden lg:block"}`}
    >
      <div className="card-elegant p-6 sticky top-24 animate-fade-in-left">
        <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </h3>

        {/* Search */}
        <Search />

        {/* Categories */}
        <SidebarCategories />
        {/* Price Range */}
       <PriceRanges />

        {/* In Stock */}
        <div className="mb-6">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              className="w-4 h-4 rounded text-primary border-border focus:ring-primary/20"
            />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
              In Stock Only
            </span>
          </label>
        </div>

        {/* Clear Filters */}
        <button className="w-full py-2.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
          Clear All Filters
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
