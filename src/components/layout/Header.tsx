import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronDown, Menu, X } from "lucide-react";
import { navigation } from "../../data/site";
import { products } from "../../data/products";
import { cn } from "../../lib/utils";
import Logo from "../ui/Logo";
import { ButtonLink } from "../ui/Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="container-x">
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-5",
            scrolled
              ? "border-line/80 bg-white/85 shadow-soft backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Logo className="shrink-0" />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="ניווט ראשי">
            {navigation.map((item) =>
              item.hasMenu ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <button
                    type="button"
                    className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-soft hover:text-brand-700"
                    aria-haspopup="true"
                    aria-expanded={productsOpen}
                    onClick={() => setProductsOpen((value) => !value)}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        productsOpen && "rotate-180",
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {productsOpen ? (
                      <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute right-0 top-full w-[22rem] pt-3"
                      >
                        <div className="overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-card">
                          {products.map((product) => (
                            <Link
                              key={product.slug}
                              to={`/products/${product.slug}`}
                              className="group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-surface-soft"
                            >
                              <span
                                className={cn(
                                  "mt-0.5 h-9 w-1.5 shrink-0 rounded-full bg-gradient-to-b",
                                  product.accent.from,
                                  product.accent.to,
                                )}
                              />
                              <span className="flex-1">
                                <span className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold text-ink">
                                    {product.name}
                                  </span>
                                  <ArrowLeft className="h-4 w-4 text-ink-faint transition-transform group-hover:-translate-x-0.5 group-hover:text-brand-600" />
                                </span>
                                <span className="mt-1 block text-xs leading-5 text-ink-muted">
                                  {product.category}
                                </span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="rounded-full px-3.5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:bg-surface-soft hover:text-brand-700"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <ButtonLink to="/#contact" size="sm">
              תיאום הדגמה
              <ArrowLeft className="h-4 w-4" />
            </ButtonLink>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "סגירת תפריט" : "פתיחת תפריט"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-x lg:hidden"
          >
            <div className="mt-3 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-3xl border border-line bg-white p-4 shadow-card">
              <nav className="flex flex-col" aria-label="ניווט למובייל">
                {navigation.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="rounded-2xl px-4 py-3 text-base font-semibold text-ink-soft transition-colors hover:bg-surface-soft"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-3 border-t border-line pt-3">
                <p className="px-4 pb-2 text-xs font-bold uppercase tracking-wide text-ink-faint">
                  מוצרים
                </p>
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/products/${product.slug}`}
                    className="flex items-center gap-3 rounded-2xl px-4 py-2.5 transition-colors hover:bg-surface-soft"
                  >
                    <span
                      className={cn(
                        "h-7 w-1.5 rounded-full bg-gradient-to-b",
                        product.accent.from,
                        product.accent.to,
                      )}
                    />
                    <span className="text-sm font-semibold text-ink">
                      {product.name}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4">
                <ButtonLink to="/#contact" className="w-full" size="lg">
                  תיאום הדגמה
                  <ArrowLeft className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
