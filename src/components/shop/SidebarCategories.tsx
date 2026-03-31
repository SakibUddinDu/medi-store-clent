import { getCategories } from "@/services/medicine.service";

interface Category {
  id: string;
  name: string;
  icon: string;
}

export default async function SidebarCategories() {
  const categories = (await getCategories()) || [];
  return (
    <div className="mb-6">
      <label className="text-sm font-medium text-foreground mb-3 block">
        Category
      </label>
      <div className="space-y-2">
        {categories?.map((category: Category, index: number) => (
          <label
            key={category.id}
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
              {category.name}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
