import { ArrowLeft, Award, Car, Headphones, Cpu } from "lucide-react";
import type { ComponentType } from "react";
import { Section } from "../ui/Section";
import Reveal from "../animations/Reveal";
import { Stagger, StaggerItem } from "../animations/Stagger";
import { ButtonLink } from "../ui/Button";
import { advantages } from "../../data/site";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  experience: Award,
  automotive: Car,
  support: Headphones,
  technology: Cpu,
};

export default function WhyUs() {
  return (
    <Section id="why" className="border-y border-line bg-white">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">למה אייל פתרונות תוכנה?</span>
          <h2 className="heading-lg mt-5">
            לא רק תוכנה.
            <br />
            <span className="text-gradient">שותפים להצלחה שלכם.</span>
          </h2>
          <p className="body-lg mt-5">
            אנחנו מכירים את השטח, את הלחץ היומיומי ואת הצורך בפתרון שעובד.
            לכן אנחנו מלווים כל לקוח לאורך הדרך — מהאפיון ועד התמיכה השוטפת.
          </p>
          <div className="mt-8">
            <ButtonLink to="/#contact" variant="secondary">
              דברו איתנו
              <ArrowLeft className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-2">
          {advantages.map((advantage, index) => {
            const Icon = icons[advantage.icon] ?? Award;
            return (
              <StaggerItem
                key={advantage.title}
                className="card card-hover group relative overflow-hidden p-6"
              >
                <span className="pointer-events-none absolute -left-2 -top-4 font-display text-7xl font-extrabold text-surface-soft">
                  0{index + 1}
                </span>
                <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="relative mt-5 text-lg font-bold text-ink">
                  {advantage.title}
                </h3>
                <p className="relative mt-2 text-sm leading-7 text-ink-muted">
                  {advantage.description}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
