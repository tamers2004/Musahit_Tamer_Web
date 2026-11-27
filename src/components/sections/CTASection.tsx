import { ArrowLeft, Phone } from "lucide-react";
import Container from "../ui/Container";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import { site } from "../../data/site";

export default function CTASection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 px-6 py-14 text-white shadow-float sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
            >
              <div className="absolute inset-0 bg-grid" />
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
              <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-sky-300/30 blur-3xl" />
            </div>

            <div className="relative grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
                  מתחילים בשיחה אחת
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  מוכנים לשדרג את דרך העבודה?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-brand-100">
                  נשמח להכיר את העסק שלכם, להבין את הצרכים ולהראות איך המערכות
                  שלנו יכולות לייעל את העבודה היומיומית.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <ButtonLink to="/#contact" variant="secondary" size="lg">
                  תיאום הדגמה
                  <ArrowLeft className="h-4 w-4" />
                </ButtonLink>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  <span dir="ltr">{site.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
