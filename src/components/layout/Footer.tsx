import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { site } from "../../data/site";
import { products } from "../../data/products";
import Logo from "../ui/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-soft">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-ink-muted">
              מערכות תוכנה מתקדמות לניהול מוסכים, מרכזי שירות ועסקים. ניסיון
              מקצועי, טכנולוגיה חכמה וליווי אישי לאורך כל הדרך.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-ink">מוצרים</h3>
            <ul className="mt-4 space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to={`/products/${product.slug}`}
                    className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-ink">ניווט</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  to="/#about"
                  className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                >
                  אודות
                </Link>
              </li>
              <li>
                <Link
                  to="/#services"
                  className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                >
                  שירותים
                </Link>
              </li>
              <li>
                <Link
                  to="/#news"
                  className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                >
                  עדכונים
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                >
                  צור קשר
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-ink">יצירת קשר</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-700"
                >
                  <Phone className="h-4 w-4 text-brand-600" />
                  <span dir="ltr">{site.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={site.emailHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-700"
                >
                  <Mail className="h-4 w-4 text-brand-600" />
                  <span dir="ltr">{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>{site.address}</span>
              </li>
            </ul>
            <Link
              to="/#contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-700 transition-colors hover:text-brand-800"
            >
              תיאום הדגמה
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. כל הזכויות שמורות.
          </p>
          <p>עמוד זה נבנה כדף תדמית והדגמה לפתרונות החברה.</p>
        </div>
      </div>
    </footer>
  );
}
