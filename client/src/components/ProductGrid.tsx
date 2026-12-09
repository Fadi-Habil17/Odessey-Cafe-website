import { useEffect, useMemo, useState } from "react";
import { AlertCircle, Coffee } from "lucide-react";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import Reveal from "./Reveal";
import type { MenuItem } from "../types";

const PAGE_SIZE = 12;

interface ProductGridProps {
  items: MenuItem[];
  loading: boolean;
  onAdd: (item: MenuItem) => void;
  error?: string | null;
  resetKey?: string;
}

export default function ProductGrid({
  items,
  loading,
  onAdd,
  error,
  resetKey = "",
}: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));

  useEffect(() => {
    setCurrentPage(1);
  }, [resetKey]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const visibleItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, currentPage]);

  function changePage(page: number) {
    setCurrentPage(page);
    document.getElementById("signature-menu")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-[1.2rem] border border-gold-200/70 bg-marble-200"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center" role="alert">
        <div className="editorial-panel rounded-[1.4rem] border border-wine-200 p-8 sm:p-10">
          <AlertCircle className="mx-auto mb-3 text-wine-600" size={30} />
          <p className="font-display text-3xl text-aegean-900">
            تعذر تحميل القائمة
          </p>
          <p className="mt-3 text-sm leading-relaxed text-aegean-700">{error}</p>
          <p className="mt-2 text-xs text-aegean-500">
            تحقق من الاتصال وحاول تحديث الصفحة.
          </p>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl py-16 text-center">
        <div className="editorial-panel rounded-[1.4rem] border border-gold-200/70 p-8 sm:p-10">
          <Coffee className="mx-auto mb-3 text-aegean-600" size={28} />
          <p className="font-display text-3xl text-aegean-900">
            لا توجد أصناف في هذا القسم حالياً
          </p>
          <p className="mt-3 text-sm text-aegean-600">
            جرّب قسماً آخر أو عدّل كلمات البحث.
          </p>
        </div>
      </div>
    );
  }

  const firstItem = (currentPage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(currentPage * PAGE_SIZE, items.length);

  return (
    <div className="py-2">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-display text-3xl text-aegean-900 sm:text-4xl">
            قائمتنا
          </p>
          <p className="mt-1 text-xs text-aegean-500">
            عرض {firstItem}–{lastItem} من {items.length} صنف
          </p>
        </div>
        <span className="rounded-full border border-gold-200 bg-marble-50 px-3 py-1.5 text-[11px] font-semibold text-aegean-700">
          الصفحة {currentPage} من {totalPages}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {visibleItems.map((item, index) => (
          <Reveal key={item._id} delay={Math.min(index % 4, 3) * 65}>
            <ProductCard item={item} onAdd={onAdd} />
          </Reveal>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={changePage}
        label="صفحات قائمة المنتجات"
      />
    </div>
  );
}
