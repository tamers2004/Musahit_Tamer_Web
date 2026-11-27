import { Building2, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import Reveal from "../animations/Reveal";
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
  const marquee = [...customers, ...customers];

  return (
    <Section id="customers" className="overflow-hidden">
      <SectionHeading
        align="center"
        eyebrow="לקוחות"
        title={
          <>
            עסקים שבוחרים לעבוד
            <br />
            <span className="text-gradient">עם פתרון שעובד.</span>
          </>
        }
        description="אנחנו מלווים עסקים מתחומים שונים, עם דגש על עולם הרכב והשירות. הלוגואים וההמלצות יוצגו בהתאם לאישור הלקוחות."
      />

      <Reveal className="mt-12">
        <div className="mask-fade-x overflow-hidden">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {marquee.map((customer, index) => (
              <span
                key={`${customer}-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink-soft shadow-soft"
              >
                <Building2 className="h-4 w-4 text-brand-500" />
                {customer}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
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

      <Reveal className="mt-8">
        <div className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50/60 p-5 text-sm leading-7 text-brand-900">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
          <p>
            אין אנו מפרסמים המלצות או נתוני לקוחות ללא אישור. לפרטים על לקוחות
            והפניות — נשמח לשוחח איתכם ישירות.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
