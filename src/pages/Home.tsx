import Hero from "../components/sections/Hero";
import Trust from "../components/sections/Trust";
import Products from "../components/sections/Products";
import WhyUs from "../components/sections/WhyUs";
import Services from "../components/sections/Services";
import Customers from "../components/sections/Customers";
import News from "../components/sections/News";
import CTASection from "../components/sections/CTASection";
import Contact from "../components/sections/Contact";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function Home() {
  useDocumentTitle(
    "אייל פתרונות תוכנה | מערכות חכמות לניהול מוסכים ומרכזי שירות",
    "מערכות מתקדמות לניהול מוסכים, מרכזי שירות ועסקים — מוסכית 2020, מערכת בדיקת קנייה לרכב, אופק פתרונות ו-SMSender. ניסיון מקצועי, תמיכה וליווי.",
  );

  return (
    <>
      <Hero />
      <Trust />
      <Products />
      <WhyUs />
      <Services />
      <Customers />
      <News />
      <CTASection />
      <Contact />
    </>
  );
}
