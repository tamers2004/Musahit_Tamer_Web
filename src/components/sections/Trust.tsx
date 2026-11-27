import { ShieldCheck } from "lucide-react";
import { Section } from "../ui/Section";
import Reveal from "../animations/Reveal";
import { Stagger, StaggerItem } from "../animations/Stagger";
import { trustStats } from "../../data/site";

export default function Trust() {
  return (
    <Section id="about" className="border-y border-line bg-surface-soft/70">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
            ניסיון שמדבר בעד עצמו
          </span>
          <h2 className="heading-lg mt-5">
            שנים של ניסיון.
            <br />
            <span className="text-gradient">מערכות שעובדות בשטח.</span>
          </h2>
          <p className="body-lg mt-5">
            אנחנו מפתחים ומלווים מערכות תוכנה לעסקים כבר שנים רבות, עם התמחות
            מיוחדת בעולם הרכב — מהמוסך העצמאי ועד מרכזי השירות והבדיקה.
          </p>
          <p className="mt-4 text-sm leading-7 text-ink-muted">
            הניסיון שלנו נבנה מעבודה יומיומית עם לקוחות, מהקמת מערכת ועד תמיכה
            שוטפת לאורך שנים.
          </p>
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-3">
          {trustStats.map((stat) => (
            <StaggerItem
              key={stat.label}
              className="card card-hover flex flex-col justify-between p-6"
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-brand-700">
                {stat.value}
              </p>
              <div className="mt-6">
                <p className="text-sm font-bold text-ink">{stat.label}</p>
                <p className="mt-1 text-xs leading-5 text-ink-muted">{stat.note}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
