
import { LucideIcon } from "lucide-react";
import CategoryCard from "../shared/CategoryCard";
import CategoriesDialog from "../shared/CategoriesDialog";
import { Shield, Sparkles, Droplets, Thermometer, Stethoscope, Leaf, Baby, Eye, Bone,Brain, Heart, Pill  } from "lucide-react";
import { getCategories } from "@/services/medicine.service";

interface Category {
  name: string;
  icon: LucideIcon;
  productCount: number;
  href: string;
}

// Map icon names to Lucide icon components
// const iconMap: Record<string, LucideIcon> = {
//   Pill,
//   Heart,
//   Brain,
//   Eye,
//   Bone,
//   Baby,
//   Leaf,
//   Sparkles,
// };

// // Default fallback categories in case API fails
// const defaultCategories = [
//   { name: "Pain Relief", icon: Pill, productCount: 245, href: "/shop?category=pain-relief" },
//   { name: "Heart Health", icon: Heart, productCount: 189, href: "/shop?category=heart-health" },
//   { name: "Brain & Memory", icon: Brain, productCount: 156, href: "/shop?category=brain-memory" },
//   { name: "Eye Care", icon: Eye, productCount: 98, href: "/shop?category=eye-care" },
//   { name: "Bone & Joint", icon: Bone, productCount: 167, href: "/shop?category=bone-joint" },
//   { name: "Baby Care", icon: Baby, productCount: 234, href: "/shop?category=baby-care" },
//   { name: "Herbal & Natural", icon: Leaf, productCount: 312, href: "/shop?category=herbal" },
//   { name: "Skin & Beauty", icon: Sparkles, productCount: 278, href: "/shop?category=skin-beauty" },
// ];


const CategoriesSection = async () => {
  const categories = await getCategories();
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Browse by Category
          </span>
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-foreground mb-4">
            Shop by Health Needs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find the right products for your health concerns. Browse our carefully curated categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-6">
          {Array.isArray(categories) && categories.map((category: Category, index: number) => (
            <div
              key={category.name}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CategoryCard{...category} />
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-10 animate-fade-in animation-delay-400">
          <CategoriesDialog>
            <button className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300">
              View All Categories
              <span className="text-lg">→</span>
            </button>
          </CategoriesDialog>
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
