"use client";

import { useState } from "react";
import {
  SlidersHorizontal,
  ChevronDown,
  Grid3X3,
  List,
} from "lucide-react";

interface Props {
  total: number;
}

const ShopToolbar = ({ total }: Props) => {
  const [viewMode, setViewMode] = useState("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 animate-fade-in">

      <p className="text-muted-foreground text-sm">
        Showing 1-{total} of 100 products 
      </p>

      <div className="flex items-center gap-4">

        {/* Filter Toggle */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded-lg"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </button>

        {/* Sort */}
        <button className="flex items-center gap-2 px-4 py-2 border rounded-lg">
          Sort by Popular
          <ChevronDown className="w-4 h-4" />
        </button>

        {/* View Mode */}
        <div className="hidden sm:flex border rounded-lg p-1">

          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md ${
              viewMode === "grid"
                ? "bg-primary text-white"
                : ""
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>

          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md ${
              viewMode === "list"
                ? "bg-primary text-white"
                : ""
            }`}
          >
            <List className="w-4 h-4" />
          </button>

        </div>
      </div>
    </div>
  );
};

export default ShopToolbar;