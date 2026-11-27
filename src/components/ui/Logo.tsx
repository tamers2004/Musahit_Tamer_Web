import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="אייל פתרונות תוכנה — לדף הבית"
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-brand-900 text-white shadow-soft transition-transform duration-300 group-hover:-rotate-6">
        <svg
          viewBox="0 0 32 32"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 25V7h6.4c5 0 8.2 3.1 8.2 7.6 0 4.5-3.2 7.6-8.2 7.6H11V25H7Z"
            fill="currentColor"
          />
          <circle cx="24.5" cy="8" r="3" fill="#8FB6FF" />
          <path
            d="M21 24h6"
            stroke="#8FB6FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-ink">
          אייל פתרונות תוכנה
        </span>
        <span className="mt-1 text-[11px] font-medium tracking-wide text-ink-muted">
          EYAL SOFTWARE SOLUTIONS
        </span>
      </span>
    </Link>
  );
}
