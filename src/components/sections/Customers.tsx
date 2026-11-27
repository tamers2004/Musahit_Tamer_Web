import { Building2, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import Reveal from "../animations/Reveal";
import Photo from "../ui/Photo";
import { photos } from "../../data/photos";
import { customers } from "../../data/site";

const pillars = [
  {
    icon: Building2,
    title: "מגוון סוגי עסקים",
    description: "מוסכים, מרכזי שירות, מכוני בדיקה ועסקי רכב.",
  },
  {
    icon: Handshake,
    title: "קשר ארוך טווח",
    description: "ליווי מתמשך ולא רק התקנה חד-פעמית.",
  },
  {
    icon: ShieldCheck,
    title: "אחריות מקצועית",
    description: "מערכת יציבה ותמיכה שלא משאירה אתכם לבד.",
  },
];

export default function Customers() {
  return (
    <Section id="customers" className="overflow-hidden">
      <SectionHeading
        align="center"
        eyebrow="לקוחות"
        title={
          <>
            עסקים שבוחרים לעבוד
            <br />
            <span className="text-brand-600">עם פתרון שעובד.</span>
          </>
        }
        description="אנחנו מלווים עסקים מתחומים שונים, עם דגש על עולם הרכב והשירות. הלוגואים וההמלצות יוצגו בהתאם לאישור הלקוחות."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
        <Reveal className="relative mb-6 lg:mb-0">
          <div className="photo-frame h-full">
            <Photo
              {...photos.luxuryGarage}
              className="h-full min-h-[20rem]"
            />
          </div>

          <div className="absolute -bottom-5 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-card sm:block">
            <Photo {...photos.showroomSuv} className="aspect-[3/4]" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="card flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-sm font-bold text-brand-700">
                סוגי העסקים שאנחנו מלווים
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {customers.map((customer) => (
                  <span
                    key={customer}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-soft px-3.5 py-2 text-xs font-semibold text-ink-soft"
                  >
                    <Building2 className="h-3.5 w-3.5 text-brand-600" />
                    {customer}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm leading-7 text-brand-900">
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <p>
                אין אנו מפרסמים המלצות או נתוני לקוחות ללא אישור. לפרטים על לקוחות
                והפניות — נשמח לשוחח איתכם ישירות.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <Reveal key={pillar.title}>
              <div className="card h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-7 text-ink-muted">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
