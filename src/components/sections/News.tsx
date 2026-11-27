import { ArrowLeft, CalendarDays } from "lucide-react";
import { Section, SectionHeading } from "../ui/Section";
import Reveal from "../animations/Reveal";
import { ButtonLink } from "../ui/Button";
import Photo from "../ui/Photo";
import { updates } from "../../data/site";

const dateFormatter = new Intl.DateTimeFormat("he-IL", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default function News() {
  return (
    <Section id="news" className="border-y border-line bg-surface-soft/70">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="מה חדש"
          title={
            <>
              עדכונים, מודולים
              <br />
              <span className="text-brand-600">והרחבות חדשות.</span>
            </>
          }
          description="כל מה שמתחדש במערכות שלנו — במקום אחד, מסודר ונגיש."
        />
        <Reveal className="shrink-0">
          <ButtonLink to="/#contact" variant="secondary">
            לקבלת עדכונים
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        {updates.map((update) => (
          <Reveal key={update.title}>
            <article className="card card-hover group flex h-full flex-col overflow-hidden">
              <Photo
                {...update.image}
                className="aspect-[16/10]"
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                    {update.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-faint">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {dateFormatter.format(new Date(update.date))}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{update.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-ink-muted">
                  {update.description}
                </p>
                <div className="mt-5 border-t border-line pt-4">
                  <span className="text-xs font-semibold text-ink-faint">
                    {update.tag}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
