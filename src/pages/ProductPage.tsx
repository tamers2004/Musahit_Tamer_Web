import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, ChevronLeft } from "lucide-react";
import { getProduct, products } from "../data/products";
import AbstractVisual from "../components/visuals/AbstractVisual";
import Container from "../components/ui/Container";
import Reveal from "../components/animations/Reveal";
import { Stagger, StaggerItem } from "../components/animations/Stagger";
import { ButtonLink } from "../components/ui/Button";
import { Section } from "../components/ui/Section";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import NotFound from "./NotFound";
import { cn } from "../lib/utils";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProduct(slug) : undefined;

  useDocumentTitle(
    product
      ? `${product.name} | אייל פתרונות תוכנה`
      : "המוצר לא נמצא | אייל פתרונות תוכנה",
    product?.description,
  );

  if (!product) {
    return <NotFound />;
  }

  const related = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />
          <div
            className={cn(
              "absolute -top-40 left-1/3 h-[30rem] w-[30rem] rounded-full opacity-70 blur-3xl",
              product.accent.soft,
            )}
          />
        </div>

        <Container className="relative">
          <nav
            aria-label="מיקום בעץ האתר"
            className="flex flex-wrap items-center gap-1.5 text-sm text-ink-muted"
          >
            <Link to="/" className="transition-colors hover:text-brand-700">
              דף הבית
            </Link>
            <ChevronLeft className="h-4 w-4 text-ink-faint" />
            <Link to="/#products" className="transition-colors hover:text-brand-700">
              מוצרים
            </Link>
            <ChevronLeft className="h-4 w-4 text-ink-faint" />
            <span className="font-semibold text-ink">{product.name}</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <span
                className={cn(
                  "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
                  product.accent.soft,
                  product.accent.text,
                )}
              >
                {product.category}
              </span>
              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>
              <p className={cn("mt-3 text-xl font-semibold", product.accent.text)}>
                {product.tagline}
              </p>
              <p className="body-lg mt-5">{product.longDescription}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/#contact" size="lg">
                  תיאום הדגמה
                  <ArrowLeft className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink to="/#products" size="lg" variant="secondary">
                  חזרה לכל המוצרים
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.12} y={30} className="relative">
              <div
                className={cn(
                  "absolute -inset-5 -z-10 rounded-[2.75rem] opacity-70 blur-2xl",
                  product.accent.soft,
                )}
              />
              <AbstractVisual slug={product.slug} />
            </Reveal>
          </div>
        </Container>
      </section>

      <Section className="border-y border-line bg-surface-soft/70">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <span className="eyebrow">יכולות מרכזיות</span>
            <h2 className="heading-md mt-4">מה אפשר לעשות עם {product.shortName}</h2>
            <p className="body-md mt-3">
              {product.description}
            </p>
          </Reveal>

          <Stagger className="grid gap-3 sm:grid-cols-2">
            {product.features.map((feature) => (
              <StaggerItem
                key={feature}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-soft"
              >
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full",
                    product.accent.soft,
                    product.accent.text,
                  )}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-semibold text-ink-soft">{feature}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <Reveal>
          <span className="eyebrow">היתרונות</span>
          <h2 className="heading-md mt-4">למה לעבוד עם {product.shortName}</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {product.benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 0.06}>
              <div className="card card-hover h-full p-6">
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-1 text-xs font-bold",
                    product.accent.soft,
                    product.accent.text,
                  )}
                >
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-muted">
                  {benefit.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 px-6 py-12 text-white sm:px-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-grid" />
            </div>
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                  רוצים לראות את {product.shortName} בפעולה?
                </h2>
                <p className="mt-2 max-w-xl text-brand-100">
                  נתאם הדגמה קצרה ומותאמת לעסק שלכם — בלי התחייבות.
                </p>
              </div>
              <ButtonLink to="/#contact" variant="secondary" size="lg">
                לתיאום הדגמה
                <ArrowLeft className="h-4 w-4" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section className="pt-0">
        <Reveal>
          <h2 className="heading-md">פתרונות נוספים</h2>
        </Reveal>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {related.map((item) => (
            <Reveal key={item.slug}>
              <Link
                to={`/products/${item.slug}`}
                className="card card-hover group flex h-full flex-col p-6"
              >
                <span
                  className={cn(
                    "inline-flex w-fit rounded-full px-2.5 py-1 text-[11px] font-bold",
                    item.accent.soft,
                    item.accent.text,
                  )}
                >
                  {item.category}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">
                  {item.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700">
                  לפרטים
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
