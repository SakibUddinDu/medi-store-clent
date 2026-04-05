"use client";

import { useState } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import {
  SlidersHorizontal,
  ChevronDown,
  Grid3X3,
  List,
} from "lucide-react";

interface Props {
  total: number;
}

const sortOptions = [
  { label: "Popular", value: "popular" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Top Rated", value: "rating" },
];

const ShopToolbar = ({ total }: Props) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [viewMode, setViewMode] = useState("grid");
  const [sortOpen, setSortOpen] = useState(false);

  const currentSort = searchParams.get("sort") ?? "popular";
  const sidebarOpen = searchParams.get("sidebar") === "open";

  const currentSortLabel =
    sortOptions.find((o) => o.value === currentSort)?.label ?? "Popular";

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value === "popular") {
      params.delete("sort");
    } else {
      params.set("sort", value);
    }
    replace(`${pathname}?${params.toString()}`);
    setSortOpen(false);
  };

  const toggleSidebar = () => {
    const params = new URLSearchParams(searchParams);
    if (sidebarOpen) {
      params.delete("sidebar");
    } else {
      params.set("sidebar", "open");
    }
    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 animate-fade-in">
      <p className="text-muted-foreground text-sm">
        Showing {total} product{total !== 1 ? "s" : ""}
      </p>

      <div className="flex items-center gap-4">
        {/* Filter Toggle (mobile) */}
        <button
          onClick={toggleSidebar}
          className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded-lg"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </button>

        {/* Sort */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-2 px-4 py-2 border rounded-lg"
          >
            Sort by {currentSortLabel}
            <ChevronDown className="w-4 h-4" />
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-full mt-1 bg-background border border-border rounded-lg shadow-lg z-10 min-w-[180px]">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSortChange(option.value)}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-secondary transition-colors ${
                    currentSort === option.value
                      ? "text-primary font-medium"
                      : "text-foreground"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* View Mode */}
        <div className="hidden sm:flex border rounded-lg p-1">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-md ${
              viewMode === "grid" ? "bg-primary text-white" : ""
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-md ${
              viewMode === "list" ? "bg-primary text-white" : ""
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
