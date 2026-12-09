import type { Category } from "../types";

interface CategoryBarProps {
  categories: Category[];
  activeCategory: string;
  onSelect: (categoryId: string) => void;
}

export default function CategoryBar({
  categories,
  activeCategory,
  onSelect,
}: CategoryBarProps) {
  return (
    <div className="sticky top-[68px] z-30 border-b border-gold-300/60 bg-marble-100/95 backdrop-blur-md md:top-[76px]">
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
        {categories.map((category) => {
          const isActive = category.id === activeCategory;
          const label = category.nameAr || category.nameEn || "قسم";

          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              aria-pressed={isActive}
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "border-aegean-900 bg-aegean-900 text-marble-50 shadow-card"
                  : "border-gold-200 bg-marble-50 text-aegean-800 hover:border-aegean-600 hover:bg-marble-200"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
