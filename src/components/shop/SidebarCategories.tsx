"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";

interface Category {
  id: string;
  name: string;
  icon: string;
}

export default function SidebarCategories({
  categories,
}: {
  categories: Category[];
}) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const selectedCategory = searchParams.get("category");

  const handleCategoryChange = (categoryName: string) => {
    const params = new URLSearchParams(searchParams);

    if (categoryName === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryName);
    }

    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="mb-6">
      <label className="text-sm font-medium text-foreground mb-3 block">
        Category
      </label>

      <div className="space-y-2">
        {/* All Categories option */}
        <label className="flex items-center gap-3 cursor-pointer group animate-fade-in">
          <input
            type="radio"
            name="category"
            value="all"
            checked={!selectedCategory}
            onChange={() => handleCategoryChange("all")}
            className="w-4 h-4 text-primary border-border focus:ring-primary/20"
          />
          <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
            All Categories
          </span>
        </label>

        {categories?.map((category: Category, index: number) => (
          <label
            key={category.id}
            className="flex items-center gap-3 cursor-pointer group animate-fade-in"
            style={{ animationDelay: `${index * 30}ms` }}
          >
            <input
              type="radio"
              name="category"
              value={category.name}
              checked={selectedCategory === category.name}
              onChange={() => handleCategoryChange(category.name)}
              className="w-4 h-4 text-primary border-border focus:ring-primary/20"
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


// import { useSearchParams } from "next/navigation";

// interface Category {
//   id: string;
//   name: string;
//   icon: string;
// }
// export default function SidebarCategories({
//   categories,
// }: {
//   categories: Category[];
// }) {
//   const searchParams = useSearchParams();
//   const selectedCategory = searchParams.get("category");
//   console.log(searchParams);
//   console.log("sidebar",selectedCategory);

//   return (
//     <div className="mb-6">
//       <label className="text-sm font-medium text-foreground mb-3 block">
//         Category
//       </label>
//       <div className="space-y-2">
//         {categories?.map((category: Category, index: number) => (
//           <label
//             key={category.id}
//             className="flex items-center gap-3 cursor-pointer group animate-fade-in"
//             style={{ animationDelay: `${index * 30}ms` }}
//           >
//             <input
//               type="radio"
//               name="category"
//               className="w-4 h-4 text-primary border-border focus:ring-primary/20"
//               defaultChecked={index === 0}
//             />
//             <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-200">
//               {category.name}
//             </span>
//           </label>
//         ))}
//       </div>
//     </div>
//   );
// }
