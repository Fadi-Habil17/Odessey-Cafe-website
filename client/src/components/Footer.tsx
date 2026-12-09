import { Link } from "react-router-dom";
import { MapPin, Phone, Instagram, Clock3 } from "lucide-react";
import { WHATSAPP_NUMBER } from "../utils/contact";

export default function Footer() {
  return (
    <footer className="mt-6 bg-aegean-900 text-marble-50">
      <div className="greek-key-divider" />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <img
              src="/Logo.jpg"
              alt="Odessey Cafe logo"
              className="h-11 w-11 rounded-full border border-gold-300 bg-marble-100 object-contain p-1"
            />
            <div>
              <h3 className="font-display text-3xl leading-none tracking-[0.08em] text-marble-50">
                ODYSSEY
              </h3>
              <p className="text-[10px] uppercase tracking-[0.28em] text-gold-300">
                CAFE
              </p>
            </div>
          </div>
          <p className="max-w-xs leading-relaxed text-marble-100/75">
            مقهى دافئ وحديث يعكس ضيافة مدينة سلمية، والقهوة العربية، ومجتمع يجمع
            الناس.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
            زيارة
          </h4>
          <ul className="space-y-3 text-marble-100/80">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-300" />
              <span>سلمية - شارع البريد - سنتر النحاس</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-gold-300" />
              <a
                href={`tel:+${WHATSAPP_NUMBER}`}
                className="transition-colors hover:text-gold-300"
                dir="ltr"
              >
                +963 986 228 742
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={16} className="shrink-0 text-gold-300" />
              <a
                href="https://www.instagram.com/odyssey.cafe/"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-gold-300"
                dir="ltr"
              >
                @odyssey.cafe
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
            ساعات العمل
          </h4>
          <ul className="space-y-3 text-marble-100/80">
            <li className="flex items-center gap-2">
              <Clock3 size={16} className="text-gold-300" />
              يومياً: 9:00 ص - 11:00 م
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-gold-300">
            تابعنا
          </h4>
          <div className="flex flex-wrap gap-3 text-marble-50">
            <a
              href="https://www.instagram.com/odyssey.cafe/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold-300/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-gold-300/10"
            >
              إنستغرام
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.facebook.com/profile.php?id=61576812714366"
              className="rounded-full border border-gold-300/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-gold-300/10"
            >
              فيسبوك
            </a>
            <a
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              className="rounded-full border border-gold-300/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-gold-300/10"
            >
              واتساب
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gold-300/20">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-4 text-center text-[11px] tracking-[0.16em] text-marble-100/60">
          <span>© {new Date().getFullYear()} Odessey Cafe</span>
          <Link
            to="/admin/login"
            aria-label="دخول لوحة الإدارة"
            className="text-gold-300 transition-opacity hover:opacity-80"
          >
            ·
          </Link>
        </div>
      </div>
    </footer>
  );
}
