import { useEffect } from "react";
import { ShoppingBag, X, Minus, Plus, Trash2, MessageCircle } from "lucide-react";
import CafeImage from "./CafeImage";
import type { CartItem } from "../types";
import { buildWhatsAppOrderUrl } from "../utils/whatsapp";

interface FloatingCartProps {
  isOpen: boolean;
  cartItems: CartItem[];
  onToggle: () => void;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function FloatingCart({
  isOpen,
  cartItems,
  onToggle,
  onIncrease,
  onDecrease,
  onRemove,
}: FloatingCartProps) {
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalsByCurrency = cartItems.reduce<Record<string, number>>((totals, item) => {
    totals[item.currency] = (totals[item.currency] || 0) + item.quantity * item.price;
    return totals;
  }, {});
  const totalSummary = Object.entries(totalsByCurrency)
    .map(([currency, amount]) => `${amount.toLocaleString("ar")} ${currency}`)
    .join(" + ");

  useEffect(() => {
    if (!isOpen) return;
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") onToggle();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onToggle]);

  function handleWhatsAppCheckout() {
    if (cartItems.length === 0) return;
    window.open(buildWhatsAppOrderUrl(cartItems), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      {!isOpen && totalCount > 0 && (
        <button
          type="button"
          onClick={onToggle}
          className="fixed bottom-5 left-4 z-40 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-gold-300 bg-aegean-900 px-4 py-3 text-marble-50 shadow-elevated transition-all hover:-translate-y-1 hover:bg-aegean-800 active:scale-95 sm:bottom-6 sm:left-6 sm:px-5"
        >
          <ShoppingBag size={19} />
          <span className="truncate text-xs font-bold sm:text-sm">
            {totalCount} صنف · {totalSummary}
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-start" dir="rtl">
          <button
            type="button"
            aria-label="إغلاق السلة"
            className="cart-backdrop-enter absolute inset-0 cursor-default bg-aegean-900/55 backdrop-blur-sm"
            onClick={onToggle}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="cart-panel-enter relative flex h-full w-full max-w-md flex-col border-l border-gold-200 bg-marble-50 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gold-200 bg-aegean-900 px-4 py-4 text-marble-50 sm:px-5">
              <div className="flex items-center gap-2.5">
                <div className="rounded-full bg-gold-300/15 p-2 text-gold-300">
                  <ShoppingBag size={19} />
                </div>
                <div>
                  <h2 id="cart-title" className="font-display text-2xl leading-none">
                    طلبك من أوديسي
                  </h2>
                  <p className="mt-1 text-[10px] text-marble-100/65">
                    {totalCount} قطعة في السلة
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggle}
                className="rounded-full p-2 transition-colors hover:bg-marble-50/10 hover:text-gold-300"
                aria-label="إغلاق السلة"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {cartItems.length === 0 && (
                <div className="mx-auto mt-12 max-w-xs text-center">
                  <ShoppingBag className="mx-auto mb-3 text-gold-400" size={34} />
                  <p className="font-display text-2xl text-aegean-900">سلتك فارغة، أضف أطباقك اليونانية المفضلة!</p>
                  <p className="mt-2 text-sm leading-relaxed text-aegean-600">
                    اختر أصنافك المفضلة من القائمة، وستجدها هنا.
                  </p>
                  <button
                    type="button"
                    onClick={onToggle}
                    className="mt-5 rounded-full bg-aegean-700 px-5 py-2.5 text-xs font-bold text-marble-50 transition-colors hover:bg-aegean-900"
                  >
                    متابعة التصفح
                  </button>
                </div>
              )}

              {cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-3 rounded-2xl border border-gold-200/80 bg-marble-100 p-2.5 shadow-sm transition-colors hover:border-gold-300"
                >
                  <CafeImage
                    src={item.imageUrl}
                    alt={item.nameAr}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-aegean-900">
                      {item.nameAr || item.nameEn}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-wine-700">
                      {item.price.toLocaleString("ar")} {item.currency}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onDecrease(item._id)}
                        aria-label={`تقليل كمية ${item.nameAr}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-aegean-800 text-marble-50 transition-colors hover:bg-aegean-900"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onIncrease(item._id)}
                        aria-label={`زيادة كمية ${item.nameAr}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-aegean-800 text-marble-50 transition-colors hover:bg-aegean-900"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item._id)}
                    aria-label={`حذف ${item.nameAr} من السلة`}
                    className="rounded-full p-2 text-wine-500 transition-colors hover:bg-wine-50 hover:text-wine-700"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-gold-200 bg-marble-50 p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-aegean-700">
                    الإجمالي
                  </span>
                  <div className="text-left">
                    {Object.entries(totalsByCurrency).map(([currency, amount]) => (
                      <p key={currency} className="font-display text-xl font-bold text-wine-700">
                        {amount.toLocaleString("ar")} {currency}
                      </p>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleWhatsAppCheckout}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#238A55] py-3.5 text-sm font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-[#1D7548] hover:shadow-elevated active:scale-[0.99]"
                >
                  <MessageCircle size={18} />
                  تأكيد الطلب عبر واتساب
                </button>
                <p className="mt-2 text-center text-[10px] leading-relaxed text-aegean-500">
                  سيتم فتح واتساب برسالة تحتوي على أصنافك والإجمالي لمراجعتها قبل الإرسال.
                </p>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
