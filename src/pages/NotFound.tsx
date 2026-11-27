import { ArrowLeft } from "lucide-react";
import Container from "../components/ui/Container";
import { ButtonLink } from "../components/ui/Button";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("הדף לא נמצא | אייל פתרונות תוכנה");

  return (
    <section className="relative overflow-hidden pb-24 pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid bg-grid-fade opacity-60" />
        <div className="absolute -top-32 right-1/3 h-96 w-96 rounded-full bg-brand-100/60 blur-3xl" />
      </div>
      <Container className="relative text-center">
        <p className="font-display text-7xl font-extrabold tracking-tight text-brand-200 sm:text-8xl">
          404
        </p>
        <h1 className="heading-lg mt-4">הדף שחיפשתם לא נמצא</h1>
        <p className="body-lg mx-auto mt-4 max-w-xl">
          ייתכן שהקישור השתנה או שהדף הוסר. אפשר לחזור לדף הבית ולהמשיך משם.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink to="/" size="lg">
            חזרה לדף הבית
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
