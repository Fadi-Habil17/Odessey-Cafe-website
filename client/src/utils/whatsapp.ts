import type { CartItem } from "../types";
import { WHATSAPP_NUMBER } from "./contact";

export function buildWhatsAppOrderUrl(items: CartItem[]): string {
  const totalsByCurrency = items.reduce<Record<string, number>>((totals, item) => {
    totals[item.currency] = (totals[item.currency] || 0) + item.price * item.quantity;
    return totals;
  }, {});

  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.nameAr || item.nameEn || "صنف"} × ${item.quantity} — ${(item.price * item.quantity).toLocaleString("en-US")} ${item.currency}`,
  );
  const totals = Object.entries(totalsByCurrency).map(
    ([currency, amount]) => `${amount.toLocaleString("en-US")} ${currency}`,
  );

  const message = [
    "مرحباً Odessey Cafe، أود تأكيد طلبي:",
    "",
    ...lines,
    "",
    `الإجمالي: ${totals.join(" + ")}`,
    "يرجى تأكيد توفر الطلب وتفاصيل الاستلام. شكراً لكم.",
  ].join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
