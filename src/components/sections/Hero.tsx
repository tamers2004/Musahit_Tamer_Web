import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import AbstractVisual from "../visuals/AbstractVisual";

const highlights = [
  "ניהול כרטיסי עבודה",
  "לקוחות ורכבים",
  "מלאי וחלפים",
  "דוחות ובקרה",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-70" />
        <div className="absolute -top-48 right-1/4 h-[34rem] w-[34rem] rounded-full bg-brand-100/60 blur-3xl" />
        <div className="absolute top-24 -left-32 h-[26rem] w-[26rem] rounded-full bg-sky-100/70 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-40 w-[30rem] rounded-full bg-white/80 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <Reveal>
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5 text-brand-500" />
                פלטפורמה חכמה לניהול עולם הרכב
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="heading-xl mt-6">
                מנהלים את עולם הרכב.
                <br />
                <span className="text-gradient">בצורה חכמה יותר.</span>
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
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-100/70 via-white to-sky-100/60 blur-2xl" />
              <AbstractVisual slug="musachit" className="lg:-rotate-1" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
