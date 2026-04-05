import { LucideIcon } from "lucide-react";
import { Shield, Sparkles, Droplets, Thermometer, Stethoscope, Leaf, Baby, Eye, Bone,Brain, Heart, Pill  } from "lucide-react";
import Link from "next/link";

interface CategoryCardProps {
  name: string;
  icon: LucideIcon;
  productCount: number;
  href: string;
  color?: string;
}
const iconMap: Record<string, LucideIcon> = {
    "Pain Relief": Pill,
    "Heart Health": Heart,
    "Brain & Nerves": Brain,
    "Eye Care": Eye,
    "Bone Health": Bone,
    "Baby Care": Baby,
    "Herbal": Leaf,
    "Skin Care": Sparkles,
    "Allergy": Leaf,
    "Digestive Health": Sparkles,
    "Fever": Pill,
    "General Medicine": Pill,
  };

//   [
//   {
//     id: 'b9069f1f-7344-467b-8eee-bd5ea46eef3f',
//     name: 'Allergy',
//     icon: 'Leaf'
//   },
//   {
//     id: '22e1f18c-a19f-4aff-b275-8640429b2a89',
//     name: 'Baby Care',
//     icon: 'Baby'
//   },
//   {
//     id: '7acf7f22-b4f8-4660-93a7-061ba6633809',
//     name: 'Bone Health',
//     icon: 'Bone'
//   },
//   {
//     id: 'e132dc7b-5f89-4246-bf68-384c9fc95aa1',
//     name: 'Digestive Health',
//     icon: 'Sparkles'
//   },
//   {
//     id: 'c65d3b3f-72b2-4b49-a120-8fddb8b26a9a',
//     name: 'Eye Care',
//     icon: 'Eye'
//   },
//   {
//     id: '6094bf9d-9a45-4054-b3e0-97a6bafbc5cd',
//     name: 'Fever',
//     icon: 'Pill'
//   },
//   {
//     id: '063bec53-50ff-494a-83e5-2fea1bbaf557',
//     name: 'General Medicine',
//     icon: 'Pill'
//   },
//   {
//     id: '7a59a40e-90f4-4388-a0ca-14e589b77509',
//     name: 'Heart Health',
//     icon: 'Heart'
//   },
//   {
//     id: '962875d9-73ea-4336-9adb-b1a6bebc9ae2',
//     name: 'Mental Health',
//     icon: 'Brain'
//   },
//   {
//     id: 'a749511d-3d2c-4dc4-8f82-48eebab94ef0',
//     name: 'Skin Care',
//     icon: 'Sparkles'
//   }
// ]


const CategoryCard = ({ name, icon: Icon, productCount, href }: CategoryCardProps) => {
  
  Icon = iconMap[name] || Pill; // Fallback to Pill icon if not found
  return (
    <Link
      href={`/shop?category=${name}`}
      className="group card-elegant p-6 flex flex-col items-center text-center"
    >
      {/* Icon Container */}
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
        <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />
      </div>

      {/* Name */}
      <h3 className="font-semibold text-foreground mb-1 transition-colors duration-300 group-hover:text-primary">
        {name}
      </h3>

      {/* Product Count */}
      <p className="text-sm text-muted-foreground">
        {productCount} Products
      </p>
    </Link>
  );
};

export default CategoryCard;
