"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MedicineCard from "@/components/shared/MedicineCard";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: "1",
    name: "Paracetamol 500mg Tablets",
    manufacturer: "HealthCare Plus",
    price: 8.99,
    originalPrice: 12.99,
    rating: 4.8,
    reviewCount: 234,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    category: "Pain Relief",
    inStock: true,
  },
  {
    id: "2",
    name: "Vitamin D3 1000 IU Softgels",
    manufacturer: "NutriVit",
    price: 15.49,
    rating: 4.9,
    reviewCount: 456,
    image:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
    category: "Vitamins",
    inStock: true,
  },
  {
    id: "3",
    name: "Omega-3 Fish Oil Capsules",
    manufacturer: "OceanHealth",
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.7,
    reviewCount: 189,
    image:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop",
    category: "Heart Health",
    inStock: true,
  },
  {
    id: "4",
    name: "Multivitamin Daily Formula",
    manufacturer: "VitaCore",
    price: 19.99,
    rating: 4.6,
    reviewCount: 312,
    image:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
    category: "Vitamins",
    inStock: true,
  },
  {
    id: "5",
    name: "Antihistamine Allergy Relief",
    manufacturer: "AllerCare",
    price: 11.99,
    originalPrice: 14.99,
    rating: 4.5,
    reviewCount: 145,
    image:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
    category: "Allergy",
    inStock: false,
  },
  {
    id: "6",
    name: "Probiotic 50 Billion CFU",
    manufacturer: "GutHealth Pro",
    price: 32.99,
    rating: 4.8,
    reviewCount: 278,
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    category: "Digestive Health",
    inStock: true,
  },
  {
    id: "7",
    name: "Vitamin C 1000mg Chewables",
    manufacturer: "ImmunePlus",
    price: 14.99,
    originalPrice: 18.99,
    rating: 4.7,
    reviewCount: 523,
    image:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop",
    category: "Immunity",
    inStock: true,
  },
  {
    id: "8",
    name: "Calcium + Vitamin D3",
    manufacturer: "BoneStrong",
    price: 21.99,
    rating: 4.6,
    reviewCount: 198,
    image:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
    category: "Bone Health",
    inStock: true,
  },
];

const categories = [
  "All Categories",
  "Pain Relief",
  "Vitamins",
  "Heart Health",
  "Digestive Health",
  "Immunity",
  "Bone Health",
  "Allergy",
  "Skin Care",
];

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $10", min: 0, max: 10 },
  { label: "$10 - $25", min: 10, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "Over $50", min: 50, max: Infinity },
];

const Shop = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12">
          <div className="section-container">
            <div className="text-center animate-fade-in">
              <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-4">
                Shop Medicines
              </h1>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Browse our extensive collection of quality medicines and
                healthcare products.
              </p>
            </div>
          </div>
        </section>

        <div className="section-container py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside
              className={`lg:w-72 flex-shrink-0 ${isFilterOpen ? "block" : "hidden lg:block"}`}
            >
              <div className="card-elegant p-6 sticky top-24 animate-fade-in-left">
                <h3 className="font-semibold text-foreground mb-6 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </h3>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Search
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search medicines..."
                      className="input-elegant pl-10"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Category
                  </label>
                  <div className="space-y-2">
                    {categories.map((category, index) => (
                      <label
                        key={category}
                        className="flex items-center gap-3 cursor-pointer group animate-fade-in"
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        <input
                          type="radio"
                          name="category"
                          className="w-4 h-4 text-primary border-border focus:ring-primary/20"
                          defaultChecked={index === 0}
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                          {category}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Price Range
                  </label>
                  <div className="space-y-2">
                    {priceRanges.map((range, index) => (
                      <label
                        key={range.label}
                        className="flex items-center gap-3 cursor-pointer group animate-fade-in"
                        style={{ animationDelay: `${index * 30}ms` }}
                      >
                        <input
                          type="radio"
                          name="price"
                          className="w-4 h-4 text-primary border-border focus:ring-primary/20"
                          defaultChecked={index === 0}
                        />
                        <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                          {range.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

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

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 animate-fade-in">
                <p className="text-muted-foreground text-sm">
                  Showing{" "}
                  <span className="font-medium text-foreground">1-8</span> of{" "}
                  <span className="font-medium text-foreground">156</span>{" "}
                  products
                </p>

                <div className="flex items-center gap-4">
                  {/* Mobile Filter Toggle */}
                  <button
                    className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:border-primary hover:text-primary transition-all duration-300"
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                  </button>

                  {/* Sort Dropdown */}
                  <div className="relative">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium hover:border-primary transition-all duration-300">
                      Sort by: Popular
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  {/* View Mode */}
                  <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg border border-border">
                    <button
                      className={`p-2 rounded-md transition-all duration-200 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      className={`p-2 rounded-md transition-all duration-200 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}
                      onClick={() => setViewMode("list")}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <MedicineCard {...product} />
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-2 mt-12 animate-fade-in">
                <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {[1, 2, 3, 4, 5].map((page) => (
                  <button
                    key={page}
                    className={`w-10 h-10 rounded-lg text-sm font-medium transition-all duration-300 ${
                      page === 1
                        ? "gradient-primary text-primary-foreground"
                        : "border border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <span className="px-2 text-muted-foreground">...</span>

                <button className="w-10 h-10 rounded-lg border border-border text-sm font-medium hover:border-primary hover:text-primary transition-all duration-300">
                  20
                </button>

                <button className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Shop;
