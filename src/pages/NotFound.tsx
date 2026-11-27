import { ArrowLeft } from "lucide-react";
import Container from "../components/ui/Container";
import { ButtonLink } from "../components/ui/Button";
import Photo from "../components/ui/Photo";
import { photos } from "../data/photos";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("הדף לא נמצא | אייל פתרונות תוכנה");

  return (
    <section className="pb-24 pt-36">
      <Container className="text-center">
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

        <div className="photo-frame mx-auto mt-12 max-w-2xl">
          <Photo {...photos.mechanicGarage} className="aspect-[16/9]" />
        </div>
      </Container>
    </section>
  );
}
