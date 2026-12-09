import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  label = "التنقل بين الصفحات",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label={label}
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
      dir="rtl"
    >
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="inline-flex h-10 items-center gap-1 rounded-full border border-gold-200 bg-marble-50 px-3 text-sm font-semibold text-aegean-700 transition-colors hover:border-gold-400 hover:bg-marble-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={16} />
        <span className="hidden sm:inline">السابق</span>
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? "page" : undefined}
            aria-label={`الصفحة ${page}`}
            className={`h-10 min-w-10 rounded-full border px-3 text-sm font-bold transition-all duration-200 ${
              currentPage === page
                ? "border-aegean-900 bg-aegean-900 text-marble-50 shadow-card"
                : "border-gold-200 bg-marble-50 text-aegean-700 hover:border-gold-400 hover:bg-marble-100"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="inline-flex h-10 items-center gap-1 rounded-full border border-gold-200 bg-marble-50 px-3 text-sm font-semibold text-aegean-700 transition-colors hover:border-gold-400 hover:bg-marble-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="hidden sm:inline">التالي</span>
        <ChevronLeft size={16} />
      </button>
    </nav>
  );
}
