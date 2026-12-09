import { Plus } from "lucide-react";
import CafeImage from "./CafeImage";
import type { MenuItem } from "../types";

interface ProductCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function ProductCard({ item, onAdd }: ProductCardProps) {
  const name = item.nameAr || item.nameEn || "منتج";
  const description = item.descriptionAr;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-gold-200/80 bg-marble-100 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-aegean-600 hover:shadow-elevated">
      <div className="relative h-40 w-full overflow-hidden bg-marble-200 sm:h-48">
        <CafeImage
          src={item.imageUrl}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {item.isFeatured && (
          <span className="absolute right-2 top-2 rounded-full bg-aegean-900/90 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-marble-50 shadow-card">
            مميز
          </span>
        )}
        {!item.isAvailable && (
          <div className="absolute inset-0 flex items-center justify-center bg-aegean-900/65 backdrop-blur-[1px]">
            <span className="rounded-full border border-marble-50/50 px-4 py-2 text-xs font-semibold text-marble-50">
              غير متوفر حالياً
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h3 className="font-display text-xl font-semibold leading-tight text-aegean-900 sm:text-2xl">
          {name}
        </h3>
        <p className="mt-2 line-clamp-2 min-h-10 flex-1 text-xs leading-relaxed text-aegean-700/80">
          {description || ""}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-gold-200/70 pt-3">
          <span className="font-display text-lg font-semibold leading-none text-wine-700 sm:text-2xl">
            {item.price.toLocaleString("en-US")} {item.currency}
          </span>
          <button
            type="button"
            onClick={() => onAdd(item)}
            disabled={!item.isAvailable}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-aegean-700 bg-aegean-700 px-3 py-2 text-[10px] font-bold text-marble-50 transition-all duration-200 hover:-translate-y-0.5 hover:border-aegean-900 hover:bg-aegean-900 active:scale-95 disabled:cursor-not-allowed disabled:border-marble-300 disabled:bg-marble-200 disabled:text-aegean-500 sm:px-4"
          >
            <Plus size={14} />
            أضف
          </button>
        </div>
      </div>
    </article>
  );
}
