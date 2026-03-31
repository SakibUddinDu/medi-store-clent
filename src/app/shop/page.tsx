


import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Grid3X3,
  List,
  ChevronLeft,
  ChevronRight,
  Link,
} from "lucide-react";

import { getCategories, getMedicines } from "@/services/medicine.service";
import MedicineCard from "@/components/shared/MedicineCard";
import Sidebar from "@/components/shop/Sidebar";
import ShopToolbar from "@/components/shop/ShopToolbar";

const Shop = async () => {
 const products = await getMedicines();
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
            <Sidebar />

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <ShopToolbar total={products.length} />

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
