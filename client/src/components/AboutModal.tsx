import { X } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
      <button
        type="button"
        aria-label="إغلاق نافذة من نحن"
        className="cart-backdrop-enter absolute inset-0 cursor-default bg-aegean-900/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        className="modal-enter relative w-full max-w-md overflow-hidden rounded-2xl border border-gold-200 bg-marble-50 shadow-elevated"
      >
        <div className="flex items-center justify-between bg-aegean-900 px-5 py-4 text-marble-50">
          <h2 id="about-title" className="font-display text-2xl font-bold">
            من نحن — Odessey
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 transition-colors hover:bg-marble-50/10 hover:text-gold-300"
            aria-label="إغلاق"
          >
            <X size={20} />
          </button>
        </div>
        <div className="greek-key-divider" />
        <div className="space-y-3 p-5 text-sm leading-relaxed text-aegean-700">
          <p>
            مرحباً بكم في <span className="font-bold text-wine-700">Odessey</span>
          </p>
          <p>
            نقدّم تشكيلة واسعة من المشروبات، الحلويات، الأراكيل، والمقبلات، جميعها
            مُحضّرة بعناية لتمنحكم تجربة سلمونية لا تُنسى.
          </p>
          <p className="text-xs text-aegean-500">
            نُسعد بزيارتكم يومياً ضمن أوقات دوامنا المُعلنة أعلاه.
          </p>
        </div>
      </section>
    </div>
  );
}
