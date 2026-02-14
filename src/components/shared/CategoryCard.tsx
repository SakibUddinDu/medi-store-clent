import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  name: string;
  icon: LucideIcon;
  productCount: number;
  href: string;
  color?: string;
}

const CategoryCard = ({ name, icon: Icon, productCount, href }: CategoryCardProps) => {
  return (
    <a
      href={href}
      className="group card-elegant p-6 flex flex-col items-center text-center"
    >
      {/* Icon Container */}
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
        <Icon className="w-7 h-7 text-primary transition-colors duration-300 group-hover:text-primary-foreground" />
      </div>

      {/* Name */}
      <h3 className="font-semibold text-foreground mb-1 transition-colors duration-300 group-hover:text-primary">
        {name}
      </h3>

      {/* Product Count */}
      <p className="text-sm text-muted-foreground">
        {productCount} Products
      </p>
    </a>
  );
};

export default CategoryCard;
