

import { Shield, Sparkles, Droplets, Thermometer, Stethoscope, Leaf, Baby, Eye, Bone,Brain, Heart, Pill  } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { getCategories } from "@/services/medicine.service";

interface Category {
  name: string;
  icon: keyof typeof ICONS;
  // count: number;
  // color: string;
}

interface CategoriesDialogProps {
  children: React.ReactNode;
}

const ICONS = {
  Shield,
  Sparkles,
  Droplets,
  Thermometer,
  Stethoscope,
  Leaf,
  Baby,
  Eye,
  Bone,
  Brain,
  Heart,
  Pill,
};

const CategoriesDialog = async({ children }: CategoriesDialogProps) => {
   
  const categories = await getCategories();

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Browse All Categories</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
          {categories?.map((category: Category, index: number) => {
            const Icon = ICONS[category.icon as keyof typeof ICONS] ?? Pill;
            return (
            <a
              key={category.name}
              href={`/shop?category=${category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              className="group p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="font-medium text-foreground group-hover:text-primary transition-colors">{category.name}</p>
              <p className="text-sm text-muted-foreground">{category.count} 10 products</p>
            </a>
          )})}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CategoriesDialog;
