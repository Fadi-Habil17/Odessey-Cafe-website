import { useEffect, useState } from "react";
import { Search, ShoppingBag } from "lucide-react";

interface HeaderProps {
  cartCount: number;
  onSearchChange: (value: string) => void;
  onCartClick: () => void;
}

export default function Header({
  cartCount,
  onSearchChange,
  onCartClick,
}: HeaderProps) {
  const [badgeAnimation, setBadgeAnimation] = useState(false);

  useEffect(() => {
    if (!cartCount) return;
    setBadgeAnimation(true);
    const timeout = window.setTimeout(() => setBadgeAnimation(false), 320);
    return () => window.clearTimeout(timeout);
  }, [cartCount]);

  return (
    <header className="sticky top-0 z-40 border-b border-gold-300/70 bg-marble-100/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:py-4">
        <a href="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label="Odessey Cafe - الصفحة الرئيسية">
          <img
            src="/Logo.jpg"
            alt="Odessey Cafe logo"
            className="h-10 w-10 rounded-full border border-gold-300 bg-aegean-900 object-contain p-1 shadow-card sm:h-12 sm:w-12"
          />
          <div>
            <span className="block font-display text-xl leading-none tracking-[0.08em] text-aegean-900 sm:text-[2rem]">
              ODYSSEY
            </span>
            <span className="text-[9px] uppercase tracking-[0.28em] text-aegean-600 sm:text-[10px]">
              CAFE
            </span>
          </div>
        </a>

        <div className="flex w-full items-center justify-end gap-2 sm:w-auto sm:gap-3">
          <label className="flex min-w-0 flex-1 items-center rounded-full border border-gold-200 bg-marble-50 px-3 py-2 text-sm text-aegean-900 transition-colors focus-within:border-aegean-600 sm:w-56 sm:flex-initial">
            <Search size={15} className="ml-2 shrink-0 text-aegean-600" />
            <input
              type="search"
              placeholder="ابحث عن طلبك..."
              onChange={(event) => onSearchChange(event.target.value)}
              className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-aegean-500/70 sm:text-sm"
              aria-label="ابحث في قائمة الطعام"
            />
          </label>

          <button
            type="button"
            onClick={onCartClick}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-300 bg-marble-200 text-aegean-900 transition-all hover:-translate-y-0.5 hover:bg-gold-100 active:scale-95 sm:h-11 sm:w-11"
            aria-label={`فتح السلة، ${cartCount} قطعة`}
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span
                className={`absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-wine-600 px-1 text-[10px] font-bold text-marble-50 ${badgeAnimation ? "cart-badge-pop" : ""}`}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
