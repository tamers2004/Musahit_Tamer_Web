import { ArrowLeft, Car, CheckCircle2 } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import Photo from "../ui/Photo";
import { photos } from "../../data/photos";

const highlights = [
  "ניהול כרטיסי עבודה",
  "לקוחות ורכבים",
  "מלאי וחלפים",
  "דוחות ובקרה",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <Reveal>
              <span className="eyebrow">
                <Car className="h-3.5 w-3.5 text-brand-500" />
                פלטפורמה חכמה לניהול עולם הרכב
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="heading-xl mt-6">
                מנהלים את עולם הרכב.
                <br />
                <span className="text-brand-600">בצורה חכמה יותר.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="body-lg mt-6 max-w-xl">
                אייל פתרונות תוכנה מפתחת מערכות מתקדמות לניהול מוסכים, מרכזי
                שירות ועסקים. טכנולוגיה חכמה, ניסיון של שנים ופתרונות שמייעלים
                כל שלב בעבודה.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/#contact" size="lg">
                  תיאום הדגמה
                  <ArrowLeft className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink to="/#products" size="lg" variant="secondary">
                  הכירו את הפתרונות שלנו
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-500" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={32} className="relative">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="photo-frame">
                <Photo
                  {...photos.heroGarage}
                  srcSet={`${photos.heroGarageSmall.src} 960w, ${photos.heroGarage.src} 1920w`}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  priority
                  className="aspect-[4/3]"
                />
              </div>

              <div className="absolute -bottom-6 -left-4 hidden w-44 overflow-hidden rounded-3xl border-4 border-white bg-white shadow-card sm:block">
                <Photo {...photos.mechanicTablet} className="aspect-[3/4]" />
              </div>

              <div className="absolute -top-4 right-4 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-card backdrop-blur">
                <p className="font-display text-2xl font-extrabold text-brand-700">
                  25+
                </p>
                <p className="text-xs font-semibold text-ink-muted">
                  שנות ניסיון
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
