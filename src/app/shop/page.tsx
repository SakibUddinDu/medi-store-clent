import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { getCategories, getMedicines } from "@/services/medicine.service";
import MedicineCard from "@/components/shared/MedicineCard";
import Sidebar from "@/components/shop/Sidebar";
import ShopToolbar from "@/components/shop/ShopToolbar";

interface SearchParams {
  search?: string;
  category?: string;
  priceMin?: string;
  priceMax?: string;
  inStock?: string;
  sort?: string;
}

const Shop = async ({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) => {
  const [products, categories, params] = await Promise.all([
    getMedicines(),
    getCategories(),
    searchParams,
  ]);
  // Filter products based on URL search params
  let filtered = [...products];

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.manufacturer?.toLowerCase().includes(q)
    );
  }

  if (params.category) {
    // Products have categoryId (UUID); URL param stores category name
    const matchedCategory = categories.find(
      (cat: { id: string; name: string }) => cat.name === params.category
    );
    if (matchedCategory) {
      filtered = filtered.filter((p) => p.categoryId === matchedCategory.id);
    }
  }

  if (params.priceMin || params.priceMax) {
    const min = Number(params.priceMin ?? 0);
    const max = params.priceMax ? Number(params.priceMax) : Infinity;
    // price comes from the API as a string, so coerce to number
    filtered = filtered.filter((p) => {
      const price = Number(p.price);
      return price >= min && price <= max;
    });
  }

  if (params.inStock === "true") {
    filtered = filtered.filter((p) => p.stock > 0);
  }

  if (params.sort === "price_asc") {
    filtered.sort((a, b) => Number(a.price) - Number(b.price));
  } else if (params.sort === "price_desc") {
    filtered.sort((a, b) => Number(b.price) - Number(a.price));
  } else if (params.sort === "rating") {
    filtered.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  }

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
            <Sidebar categories={categories} />

            {/* Products Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <ShopToolbar total={filtered.length} />

              {/* Products */}
              {filtered.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((product, index) => (
                    <div
                      key={product.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <MedicineCard {...product} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <p className="text-lg font-medium text-foreground mb-2">
                    No products found
                  </p>
                  <p className="text-muted-foreground text-sm">
                    Try adjusting your search or filter criteria.
                  </p>
                </div>
              )}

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
