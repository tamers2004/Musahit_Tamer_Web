import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Compass,
  CreditCard,
  GraduationCap,
  Headphones,
  Monitor,
  Plug,
  Settings,
  Users,
} from "lucide-react";
import type { ComponentType } from "react";
import { Section, SectionHeading } from "../ui/Section";
import { Stagger, StaggerItem } from "../animations/Stagger";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import { integrations, services } from "../../data/site";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  headset: Headphones,
  remote: Monitor,
  training: GraduationCap,
  certification: BadgeCheck,
  guidance: Compass,
  customer: Users,
};

const integrationIcons: ComponentType<{ className?: string }>[] = [
  CreditCard,
  Settings,
  Users,
  Plug,
  Building2,
];

export default function Services() {
  return (
    <Section id="services" className="bg-surface-soft/70">
      <SectionHeading
        align="center"
        eyebrow="שירותים ותמיכה"
        title={
          <>
            הטכנולוגיה שלנו.
            <br />
            <span className="text-gradient">האנשים שלנו לצדכם.</span>
          </>
        }
        description="מערכת טובה מתחילה בהטמעה נכונה וממשיכה בתמיכה זמינה. אנחנו מלווים אתכם בכל שלב, עם צוות שמכיר את המוצרים לעומק."
      />

      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon] ?? Headphones;
          return (
            <StaggerItem
              key={service.title}
              className="card card-hover group p-6"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-brand-700 shadow-soft ring-1 ring-line transition-colors group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-bold text-ink">{service.title}</h3>
              <p className="mt-2 text-sm leading-7 text-ink-muted">
                {service.description}
              </p>
            </StaggerItem>
          );
        })}
      </Stagger>

      <Reveal className="mt-10">
        <div className="overflow-hidden rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-bold text-brand-700">פתרונות ואינטגרציות נוספות</p>
              <h3 className="mt-2 text-xl font-bold text-ink">
                מחברים את המערכת לכל מה שצריך
              </h3>
              <p className="mt-2 text-sm leading-7 text-ink-muted">
                מודולים והרחבות, סליקת אשראי, ניהול לקוחות וממשקים למערכות
                חיצוניות — בהתאמה לצרכים של העסק.
              </p>
            </div>
            <ButtonLink to="/#contact" variant="secondary">
              לבדיקת התאמה
              <ArrowLeft className="h-4 w-4" />
            </ButtonLink>
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {integrations.map((integration, index) => {
              const Icon = integrationIcons[index] ?? Plug;
              return (
                <span
                  key={integration}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-soft px-3.5 py-2 text-xs font-semibold text-ink-soft"
                >
                  <Icon className="h-4 w-4 text-brand-600" />
                  {integration}
                </span>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
