
// "use client";


import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMedicines } from "@/services/medicine.service";
import MedicineCard from "../shared/MedicineCard";

// const MedicineCard = dynamic(() => import("../shared/MedicineCard"), {
//   ssr: false,
// });

// const bestSellers = [
//   {
//     id: "1",
//     name: "Paracetamol 500mg Tablets",
//     manufacturer: "HealthCare Plus",
//     price: 8.99,
//     originalPrice: 12.99,
//     rating: 4.8,
//     reviewCount: 234,
//     image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
//     category: "Pain Relief",
//     inStock: true,
//   },
//   {
//     id: "2",
//     name: "Vitamin D3 1000 IU Softgels",
//     manufacturer: "NutriVit",
//     price: 15.49,
//     rating: 4.9,
//     reviewCount: 456,
//     image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
//     category: "Vitamins",
//     inStock: true,
//   },
//   {
//     id: "3",
//     name: "Omega-3 Fish Oil Capsules",
//     manufacturer: "OceanHealth",
//     price: 24.99,
//     originalPrice: 29.99,
//     rating: 4.7,
//     reviewCount: 189,
//     image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=400&fit=crop",
//     category: "Heart Health",
//     inStock: true,
//   },
//   {
//     id: "4",
//     name: "Multivitamin Daily Formula",
//     manufacturer: "VitaCore",
//     price: 19.99,
//     rating: 4.6,
//     reviewCount: 312,
//     image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop",
//     category: "Vitamins",
//     inStock: true,
//   },
//   {
//     id: "5",
//     name: "Antihistamine Allergy Relief",
//     manufacturer: "AllerCare",
//     price: 11.99,
//     originalPrice: 14.99,
//     rating: 4.5,
//     reviewCount: 145,
//     image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop",
//     category: "Allergy",
//     inStock: false,
//   },
// ];

const BestSellersSection =async () => {
  const bestSellers = await getMedicines()
  console.log("best",bestSellers)
  return (
    <section className="py-16 lg:py-24">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12 animate-fade-in">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Most Popular
            </span>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-foreground">
              Best Selling Products
            </h2>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-105">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-11 h-11 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:scale-105">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Products Carousel */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 scroll-snap-x scrollbar-hide">
          <div className="flex gap-6" style={{ width: "max-content" }}>
            {bestSellers.map((product, index) => (
              <div
                key={product.id}
                className="w-[280px] flex-shrink-0 scroll-snap-item animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <MedicineCard {...product} />
              </div>
            ))}
          </div>
        </div>

        {/* View All Link */}
        <div className="text-center mt-10 animate-fade-in animation-delay-400">
          <a href="/shop" className="btn-primary inline-flex items-center gap-2">
            View All Products
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BestSellersSection;
