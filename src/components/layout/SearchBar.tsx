"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export const SearchBar = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  return (
    <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
      <div
        className={`relative w-full transition-all duration-300 ${isSearchFocused ? "scale-105" : ""}`}
      >
        <Search
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-300 ${isSearchFocused ? "text-primary" : "text-muted-foreground"}`}
        />
        <input
          type="text"
          placeholder="Search medicines..."
          className="w-full pl-11 pr-4 py-2.5 rounded-full border border-border bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
          onFocus={() => setIsSearchFocused(true)}
          onBlur={() => setIsSearchFocused(false)}
        />
      </div>
    </div>
  );
};
