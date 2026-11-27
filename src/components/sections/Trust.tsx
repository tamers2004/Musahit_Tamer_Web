import { ShieldCheck, Wrench } from "lucide-react";
import { Section } from "../ui/Section";
import Reveal from "../animations/Reveal";
import { Stagger, StaggerItem } from "../animations/Stagger";
import Photo from "../ui/Photo";
import { photos } from "../../data/photos";
import { trustStats } from "../../data/site";

export default function Trust() {
  return (
    <Section id="about" className="border-y border-line bg-surface-soft/70">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-500" />
            ניסיון שמדבר בעד עצמו
          </span>
          <h2 className="heading-lg mt-5">
            שנים של ניסיון.
            <br />
            <span className="text-brand-600">מערכות שעובדות בשטח.</span>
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

        <Reveal delay={0.1} className="space-y-4">
          <div className="relative mb-6">
            <div className="photo-frame">
              <Photo {...photos.workshopWide} className="aspect-[16/10]" />
            </div>

            <div className="absolute -bottom-5 -right-4 hidden w-36 overflow-hidden rounded-2xl border-4 border-white bg-white shadow-card sm:block">
              <Photo {...photos.inspectionWheel} className="aspect-[3/4]" />
            </div>

            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-line bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink-soft shadow-soft backdrop-blur">
              <Wrench className="h-3.5 w-3.5 text-brand-600" />
              מערכות שעובדות בשטח
            </div>
          </div>

          <Stagger className="grid gap-3 sm:grid-cols-3">
            {trustStats.map((stat) => (
              <StaggerItem
                key={stat.label}
                className="card card-hover flex flex-col justify-between p-5"
              >
                <p className="font-display text-3xl font-extrabold tracking-tight text-brand-700">
                  {stat.value}
                </p>
                <div className="mt-4">
                  <p className="text-sm font-bold text-ink">{stat.label}</p>
                  <p className="mt-1 text-xs leading-5 text-ink-muted">
                    {stat.note}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </Section>
  );
}
