import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Coffee, MapPin, Sparkles } from "lucide-react";
import TopBanner from "../components/TopBanner";
import Header from "../components/Header";
import CategoryBar from "../components/CategoryBar";
import ProductGrid from "../components/ProductGrid";
import FloatingCart from "../components/FloatingCart";
import AboutModal from "../components/AboutModal";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import CafeImage from "../components/CafeImage";
import { fetchCategories, fetchMenuItems } from "../services/api";
import type { CartItem, Category, MenuItem } from "../types";

const CART_STORAGE_KEY = "odessey_cart_v1";

const featureCards = [
  {
    title: "موقع مميز",
    text: "شارع البريد-سنتر النحاس",
    icon: Coffee,
  },
  {
    title: "أجواء عائلية مريحة",
    text: "جلسات داخلية وخارجية، وموسيقى هادئة، وإضاءة دافئة.",
    icon: Sparkles,
  },
  {
    title: "أجواء مباريات حماسية",
    text: "عرض كافة المباريات على شاشات كبيرة، مع أصوات عالية.",
    icon: MapPin,
  },
  {
    title: "خدمات انترنت سريع",
    text: "يتوفر انترنت ضوئي بسرعات عالية جداً، مع إمكانية توصيل الأجهزة المختلفة.",
    icon: MapPin,
  },
];

function readSavedCart(): CartItem[] {
  try {
    if (typeof window === "undefined") return [];
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item): item is CartItem =>
        !!item &&
        typeof item === "object" &&
        typeof item._id === "string" &&
        typeof item.price === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [menuError, setMenuError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>(readSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    fetchCategories()
      .then((data) =>
        setCategories([{ id: "all", nameAr: "الكل", nameEn: "All" }, ...data]),
      )
      .catch(() =>
        setCategories([{ id: "all", nameAr: "الكل", nameEn: "All" }]),
      );
  }, []);

  useEffect(() => {
    let isCurrentRequest = true;
    setLoading(true);
    setMenuError(null);

    fetchMenuItems(activeCategory)
      .then((data) => {
        if (!isCurrentRequest) return;
        setItems(data);
      })
      .catch(() => {
        if (!isCurrentRequest) return;
        setItems([]);
        setMenuError("لم نتمكن من الاتصال بالقائمة حالياً. يرجى المحاولة مجدداً.");
      })
      .finally(() => {
        if (isCurrentRequest) setLoading(false);
      });

    return () => {
      isCurrentRequest = false;
    };
  }, [activeCategory]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // The cart still works for the current visit when browser storage is disabled.
    }
  }, [cart]);

  const filteredItems = useMemo(() => {
    if (!search.trim()) return items;
    const query = search.trim().toLowerCase();
    return items.filter(
      (item) =>
        (item.nameAr || "").toLowerCase().includes(query) ||
        (item.descriptionAr || "").toLowerCase().includes(query) ||
        (item.nameEn || "").toLowerCase().includes(query),
    );
  }, [items, search]);

  function handleAddToCart(item: MenuItem) {
    setCart((previous) => {
      const existing = previous.find((cartItem) => cartItem._id === item._id);
      if (existing) {
        return previous.map((cartItem) =>
          cartItem._id === item._id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }
      return [...previous, { ...item, quantity: 1 }];
    });
  }

  function handleIncrease(id: string) {
    setCart((previous) =>
      previous.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function handleDecrease(id: string) {
    setCart((previous) =>
      previous
        .map((item) =>
          item._id === id
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  function handleRemove(id: string) {
    setCart((previous) => previous.filter((item) => item._id !== id));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-marble-100 text-aegean-900">
      <TopBanner onAboutClick={() => setIsAboutOpen(true)} />
      <Header
        cartCount={cartCount}
        onSearchChange={setSearch}
        onCartClick={() => setIsCartOpen((isOpen) => !isOpen)}
      />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-gold-300/70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(218,179,131,0.22),_transparent_50%)]" />
          <div className="relative mx-auto max-w-7xl px-4 py-10 md:py-16">
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-7">
                <span className="hero-enter inline-flex items-center gap-2 rounded-full border border-gold-300/70 bg-marble-100 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-aegean-600">
                  مقهى يناسب جميع الأذواق
                </span>

                <div className="space-y-2">
                  <p className="hero-enter hero-enter-delay-1 text-[11px] font-semibold uppercase tracking-[0.42em] text-aegean-600">
                    منذ 2025
                  </p>
                  <h1 className="hero-enter hero-enter-delay-1 font-display text-5xl leading-[0.82] tracking-[-0.04em] text-aegean-900 sm:text-6xl lg:text-[7rem]">
                    ODYSSEY
                    <span className="block text-aegean-600">CAFE</span>
                  </h1>
                </div>

                <p className="hero-enter hero-enter-delay-2 max-w-xl text-lg leading-relaxed text-aegean-900/75 md:text-xl">
                  “رحلة عبر القهوة والطعام والثقافة.”
                </p>

                <div className="hero-enter hero-enter-delay-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById("signature-menu")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-aegean-700 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-marble-50 shadow-card transition-all hover:-translate-y-0.5 hover:bg-aegean-900 hover:shadow-elevated active:scale-[0.98]"
                  >
                    استكشف القائمة
                    <ArrowRight size={15} />
                  </button>
                </div>

                <div className="hero-enter hero-enter-delay-3 grid max-w-xl grid-cols-3 gap-3 pt-4 sm:gap-4">
                  {[
                    ["+15", "أراكيل مميزة"],
                    ["+20", "أصناف حلويات"],
                    ["+10", "كوكتيلات شهية"],
                  ].map(([value, label]) => (
                    <div key={label} className="editorial-panel rounded-[1.2rem] p-3 sm:p-4">
                      <p className="font-display text-3xl leading-none text-aegean-900">
                        {value}
                      </p>
                      <p className="mt-2 text-[9px] uppercase tracking-[0.12em] text-aegean-600 sm:text-[10px] sm:tracking-[0.16em]">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Reveal className="relative" delay={180}>
                <div className="architectural-frame">
                  <div className="overflow-hidden rounded-[1.1rem] border border-gold-300/70 bg-marble-200">
                    <CafeImage
                      src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
                      alt="أجواء داخلية في مقهى أوديسي"
                      className="float-soft h-[360px] w-full object-cover sm:h-[440px] lg:h-[520px]"
                      loading="eager"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-5 left-3 rounded-full border border-gold-300 bg-marble-100/95 px-3 py-3 shadow-card sm:left-5 sm:px-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="rounded-full bg-aegean-700 p-2 text-marble-50">
                      <MapPin size={14} />
                    </div>
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.18em] text-aegean-600 sm:text-[10px]">
                        موقعنا
                      </p>
                      <p className="text-xs font-semibold text-aegean-900 sm:text-sm">
                        شارع البريد-سنتر النحاس
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {featureCards.map(({ title, text, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 75}>
                <article className="editorial-panel h-full rounded-[1.5rem] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <div className="mb-4 inline-flex rounded-full border border-gold-300/70 bg-marble-200 p-3 text-aegean-600">
                    <Icon size={18} />
                  </div>
                  <h2 className="font-display text-3xl leading-tight text-aegean-900 sm:text-4xl">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-aegean-900/70">
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <CategoryBar
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <section
          id="signature-menu"
          className="mx-auto max-w-7xl scroll-mt-32 px-4 py-12 md:py-16"
        >
          <ProductGrid
            items={filteredItems}
            loading={loading}
            error={menuError}
            resetKey={`${activeCategory}:${search}`}
            onAdd={handleAddToCart}
          />
        </section>
      </main>

      <Footer />

      <FloatingCart
        isOpen={isCartOpen}
        cartItems={cart}
        onToggle={() => setIsCartOpen((isOpen) => !isOpen)}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
      />

      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />
    </div>
  );
}
