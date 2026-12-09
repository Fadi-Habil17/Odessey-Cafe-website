import { useEffect, useState } from "react";
import { Pencil, Trash2, EyeOff } from "lucide-react";
import type { Category, MenuItem } from "../../types";
import CafeImage from "../CafeImage";
import Pagination from "../Pagination";

const PAGE_SIZE = 12;

interface AdminItemsTableProps {
  items: MenuItem[];
  categories: Category[];
  isLoading: boolean;
  onEdit: (item: MenuItem) => void;
  onDelete: (item: MenuItem) => void;
}

export default function AdminItemsTable({
  items,
  categories,
  isLoading,
  onEdit,
  onDelete,
}: AdminItemsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const visibleItems = items.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  function categoryName(categoryId: string) {
    return categories.find((category) => category.id === categoryId)?.nameAr || categoryId;
  }

  if (isLoading) {
    return (
      <div className="rounded-xl border border-gold-100 bg-marble-50 p-8 text-center text-aegean-500">
        جاري تحميل الأصناف...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-gold-100 bg-marble-50 p-8 text-center text-aegean-500">
        لا توجد أصناف بعد. اضغط "إضافة صنف جديد" للبدء.
      </div>
    );
  }

  const firstItem = (currentPage - 1) * PAGE_SIZE + 1;
  const lastItem = Math.min(currentPage * PAGE_SIZE, items.length);

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-3 text-xs text-aegean-500">
        <span>عرض {firstItem}–{lastItem} من {items.length} صنف</span>
        <span>12 صنفاً في الصفحة</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-gold-100 bg-marble-50 shadow-sm">
        <table className="hidden w-full text-sm md:table">
          <thead className="bg-aegean-900 text-xs text-marble-100">
            <tr>
              <th className="px-4 py-3 text-right font-semibold">الصورة</th>
              <th className="px-4 py-3 text-right font-semibold">الاسم</th>
              <th className="px-4 py-3 text-right font-semibold">القسم</th>
              <th className="px-4 py-3 text-right font-semibold">السعر</th>
              <th className="px-4 py-3 text-right font-semibold">الحالة</th>
              <th className="px-4 py-3 text-right font-semibold">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {visibleItems.map((item) => (
              <tr
                key={item._id}
                className="border-t border-gold-100 transition-colors hover:bg-marble-100/70"
              >
                <td className="px-4 py-2">
                  <CafeImage
                    src={item.imageUrl}
                    alt={item.nameAr}
                    className="h-12 w-12 rounded-lg object-cover"
                  />
                </td>
                <td className="px-4 py-2 font-semibold text-aegean-900">{item.nameAr}</td>
                <td className="px-4 py-2 text-aegean-600">{categoryName(item.categoryId)}</td>
                <td className="px-4 py-2 font-bold text-wine-700">
                  {item.price.toLocaleString("ar")} {item.currency}
                </td>
                <td className="px-4 py-2">
                  {item.isAvailable ? (
                    <span className="rounded-full bg-olive-100 px-2.5 py-1 text-xs text-olive-700">
                      متوفر
                    </span>
                  ) : (
                    <span className="inline-flex w-fit items-center gap-1 rounded-full bg-aegean-100 px-2.5 py-1 text-xs text-aegean-600">
                      <EyeOff size={12} /> غير متوفر
                    </span>
                  )}
                </td>
                <td className="px-4 py-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="rounded-full bg-aegean-100 p-2 text-aegean-700 transition-colors hover:bg-aegean-200"
                      aria-label={`تعديل ${item.nameAr}`}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      className="rounded-full bg-wine-50 p-2 text-wine-600 transition-colors hover:bg-wine-100"
                      aria-label={`حذف ${item.nameAr}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="divide-y divide-gold-100 md:hidden">
          {visibleItems.map((item) => (
            <div key={item._id} className="flex items-center gap-3 p-3">
              <CafeImage
                src={item.imageUrl}
                alt={item.nameAr}
                className="h-14 w-14 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-aegean-900">{item.nameAr}</p>
                <p className="text-xs text-aegean-500">{categoryName(item.categoryId)}</p>
                <p className="mt-0.5 text-sm font-bold text-wine-700">
                  {item.price.toLocaleString("ar")} {item.currency}
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => onEdit(item)}
                  aria-label={`تعديل ${item.nameAr}`}
                  className="rounded-full bg-aegean-100 p-2 text-aegean-700"
                >
                  <Pencil size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(item)}
                  aria-label={`حذف ${item.nameAr}`}
                  className="rounded-full bg-wine-50 p-2 text-wine-600"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        label="صفحات إدارة الأصناف"
      />
    </div>
  );
}
