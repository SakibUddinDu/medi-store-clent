
import { Pill, Heart, Brain, Bone, Eye, Baby, Leaf, Stethoscope, Thermometer, Droplets, Shield, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";

const categories = [
  { name: "Pain Relief", icon: Pill, count: 45, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" },
  { name: "Heart Health", icon: Heart, count: 32, color: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400" },
  { name: "Brain & Nerves", icon: Brain, count: 28, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" },
  { name: "Bone & Joint", icon: Bone, count: 36, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
  { name: "Eye Care", icon: Eye, count: 24, color: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400" },
  { name: "Baby Care", icon: Baby, count: 52, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  { name: "Herbal", icon: Leaf, count: 41, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" },
  { name: "First Aid", icon: Stethoscope, count: 38, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" },
  { name: "Cold & Flu", icon: Thermometer, count: 29, color: "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400" },
  { name: "Digestive", icon: Droplets, count: 34, color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" },
  { name: "Immunity", icon: Shield, count: 27, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
  { name: "Skin Care", icon: Sparkles, count: 48, color: "bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400" },
];

interface CategoriesDialogProps {
  children: React.ReactNode;
}

const CategoriesDialog = ({ children }: CategoriesDialogProps) => {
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
          {categories.map((category, index) => (
            <a
              key={category.name}
              href={`/shop?category=${category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              className="group p-4 rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <category.icon className="w-6 h-6" />
              </div>
              <p className="font-medium text-foreground group-hover:text-primary transition-colors">{category.name}</p>
              <p className="text-sm text-muted-foreground">{category.count} products</p>
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CategoriesDialog;
