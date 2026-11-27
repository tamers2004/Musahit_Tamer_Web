import { Section, SectionHeading } from "../ui/Section";
import { products } from "../../data/products";
import ProductShowcase from "./ProductShowcase";

export default function Products() {
  return (
    <Section id="products">
      <SectionHeading
        eyebrow="המוצרים שלנו"
        title={
          <>
            פתרונות שמנהלים את העבודה.
            <br />
            <span className="text-brand-600">במקום אחד.</span>
          </>
        }
        description="כל מוצר נבנה סביב תהליך עבודה אמיתי — עם ממשק ברור, יכולות מתאימות ונתונים שמרכזים את כל מה שצריך כדי לקבל החלטות נכון."
      />

      <div className="mt-16 space-y-20 lg:space-y-28">
        {products.map((product, index) => (
          <ProductShowcase
            key={product.slug}
            product={product}
            featured={index === 0}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </Section>
  );
}
