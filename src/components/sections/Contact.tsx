import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Section } from "../ui/Section";
import Reveal from "../animations/Reveal";
import { Button } from "../ui/Button";
import { products } from "../../data/products";
import { photos } from "../../data/photos";
import { site } from "../../data/site";
import { cn } from "../../lib/utils";
import Photo from "../ui/Photo";

interface FormState {
  fullName: string;
  business: string;
  phone: string;
  email: string;
  solution: string;
  message: string;
}

const initialState: FormState = {
  fullName: "",
  business: "",
  phone: "",
  email: "",
  solution: "",
  message: "",
};

const inputClasses = (hasError: boolean) =>
  cn(
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-faint transition-colors focus:outline-none focus:ring-4",
    hasError
      ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
      : "border-line focus:border-brand-400 focus:ring-brand-100",
  );

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [sent, setSent] = useState(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const field = event.target.name as keyof FormState;
    const { value } = event.target;
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    setSent(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = "נא למלא שם מלא";
    }
    if (!form.phone.trim() && !form.email.trim()) {
      nextErrors.phone = "נא למלא טלפון או דוא״ל";
    }
    if (!form.message.trim()) {
      nextErrors.message = "נא לכתוב הודעה קצרה";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSent(false);
      return;
    }

    const subject = `פנייה חדשה מהאתר — ${form.fullName}`;
    const body = [
      `שם מלא: ${form.fullName}`,
      `שם העסק: ${form.business || "—"}`,
      `טלפון: ${form.phone || "—"}`,
      `דוא״ל: ${form.email || "—"}`,
      `סוג הפתרון המבוקש: ${form.solution || "—"}`,
      "",
      form.message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <span className="eyebrow">צור קשר</span>
          <h2 className="heading-lg mt-5">
            בואו נדבר
            <br />
            <span className="text-brand-600">על העסק שלכם.</span>
          </h2>
          <p className="body-lg mt-5">
            נשמח להכיר את הצרכים שלכם ולהציג לכם כיצד הפתרונות שלנו יכולים לייעל
            את העבודה.
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-soft">
            <Photo {...photos.reception} className="aspect-[4/3]" />
            <div className="p-6 sm:p-8">
              <p className="text-sm font-semibold text-brand-700">פרטי התקשרות</p>
              <p className="mt-2 font-display text-xl font-extrabold text-ink">
                {site.legalName}
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 text-ink-muted transition-colors hover:text-brand-700"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span dir="ltr" className="font-semibold">
                      {site.phone}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={site.emailHref}
                    className="flex items-center gap-3 text-ink-muted transition-colors hover:text-brand-700"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span dir="ltr">{site.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-ink-muted">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="leading-6">{site.address}</span>
                </li>
                <li className="flex items-center gap-3 text-ink-muted">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Clock className="h-4 w-4" />
                  </span>
                  <span>{site.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="card p-6 sm:p-8"
            aria-label="טופס יצירת קשר"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-ink">
                  שם מלא <span className="text-brand-600">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="ישראל ישראלי"
                  className={inputClasses(Boolean(errors.fullName))}
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.fullName}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="business" className="mb-1.5 block text-sm font-semibold text-ink">
                  שם העסק
                </label>
                <input
                  id="business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                  value={form.business}
                  onChange={handleChange}
                  placeholder="שם העסק"
                  className={inputClasses(false)}
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
                  טלפון
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  dir="ltr"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="050-0000000"
                  className={cn(inputClasses(Boolean(errors.phone)), "text-right")}
                  aria-invalid={Boolean(errors.phone)}
                />
                {errors.phone ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                ) : null}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-ink">
                  דוא״ל
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  dir="ltr"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="name@business.co.il"
                  className={cn(inputClasses(false), "text-right")}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="solution" className="mb-1.5 block text-sm font-semibold text-ink">
                  סוג הפתרון המבוקש
                </label>
                <select
                  id="solution"
                  name="solution"
                  value={form.solution}
                  onChange={handleChange}
                  className={inputClasses(false)}
                >
                  <option value="">בחירת פתרון</option>
                  {products.map((product) => (
                    <option key={product.slug} value={product.name}>
                      {product.name}
                    </option>
                  ))}
                  <option value="אחר">אחר / לא בטוח</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
                  הודעה <span className="text-brand-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="ספרו לנו על העסק ועל מה שתרצו לשפר"
                  className={inputClasses(Boolean(errors.message))}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? (
                  <p className="mt-1 text-xs text-rose-600">{errors.message}</p>
                ) : null}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" size="lg">
                שליחת פנייה
                <Send className="h-4 w-4" />
              </Button>
              <p className="text-xs leading-5 text-ink-faint">
                השליחה מתבצעת דרך תוכנת הדוא״ל שלכם.
              </p>
            </div>

            {sent ? (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <p>
                  נפתחה טיוטת פנייה בתוכנת הדוא״ל שלכם. אם החלון לא נפתח, ניתן
                  לכתוב לנו ישירות לכתובת{" "}
                  <a href={site.emailHref} className="font-semibold underline">
                    {site.email}
                  </a>
                  .
                </p>
              </div>
            ) : null}
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
