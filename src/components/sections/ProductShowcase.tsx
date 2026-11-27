import { ArrowLeft, Check } from "lucide-react";
import type { Product } from "../../data/products";
import AbstractVisual from "../visuals/AbstractVisual";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import { cn } from "../../lib/utils";

interface ProductShowcaseProps {
  product: Product;
  reverse?: boolean;
  featured?: boolean;
}

export default function ProductShowcase({
  product,
  reverse = false,
  featured = false,
}: ProductShowcaseProps) {
  const visibleFeatures = featured ? product.features : product.features.slice(0, 4);

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn(reverse && "lg:order-2")}>
        <span
          className={cn(
            "inline-flex items-center rounded-full px-3 py-1 text-xs font-bold",
            product.accent.soft,
            product.accent.text,
          )}
        >
          {product.category}
        </span>

        <h3 className={cn("mt-4", featured ? "heading-lg" : "heading-md")}>
          {product.name}
        </h3>
        <p className={cn("mt-2 text-lg font-semibold", product.accent.text)}>
          {product.tagline}
        </p>
        <p className="body-md mt-4">{product.description}</p>
        {featured ? (
          <p className="body-md mt-3">{product.longDescription}</p>
        ) : null}

        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {visibleFeatures.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm font-medium text-ink-soft"
            >
              <span
                className={cn(
                  "grid h-5 w-5 shrink-0 place-items-center rounded-full",
                  product.accent.soft,
                  product.accent.text,
                )}
              >
                <Check className="h-3 w-3" />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <ButtonLink to={`/products/${product.slug}`} variant="secondary">
            לפרטים על {product.shortName}
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Reveal>

      <Reveal
        delay={0.1}
        y={30}
        className={cn("relative", reverse && "lg:order-1")}
      >
        <div
          className={cn(
            "absolute -inset-5 -z-10 rounded-[2.75rem] opacity-70 blur-2xl",
            product.accent.soft,
          )}
        />
        <AbstractVisual slug={product.slug} />
      </Reveal>
    </article>
  );
}
