import { Car, CheckCircle2, FileText } from "lucide-react";
import { cn } from "../../lib/utils";

const checks = [
  { label: "מנוע ומערכת דלק", score: 92, ok: true },
  { label: "מערכת בלימה", score: 78, ok: true },
  { label: "מתלים והיגוי", score: 64, ok: false },
  { label: "מרכב ופח", score: 88, ok: true },
  { label: "חשמל ותאורה", score: 95, ok: true },
];

export default function InspectionMockup({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float">
        <div className="flex items-center justify-between border-b border-line bg-gradient-to-l from-sky-50 to-white px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-sky-600 text-white">
              <Car className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-ink">בדיקת קנייה לרכב</p>
              <p className="text-[9px] text-ink-faint">רכב מס׳ 12-345-67</p>
            </div>
          </div>
          <span className="rounded-full bg-sky-100 px-2 py-1 text-[9px] font-bold text-sky-700">
            בדיקה בתהליך
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface-soft p-3">
            <div className="relative grid h-20 w-20 shrink-0 place-items-center">
              <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90">
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="3.5"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="15.5"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeDasharray="97.4"
                  strokeDashoffset="22"
                />
              </svg>
              <div className="absolute text-center">
                <p className="font-display text-xl font-extrabold text-sky-700">78</p>
                <p className="text-[8px] text-ink-faint">ציון</p>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-[11px] font-bold text-ink">סיכום בדיקה</p>
              <p className="mt-1 text-[9px] leading-4 text-ink-muted">
                5 סעיפים נבדקו · ליקוי אחד פתוח · מוכן להפקת דוח
              </p>
              <div className="mt-2 flex gap-1.5">
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[8px] font-bold text-emerald-700">
                  4 תקינים
                </span>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[8px] font-bold text-amber-700">
                  1 לטיפול
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 space-y-1.5">
            {checks.map((check) => (
              <div
                key={check.label}
                className="flex items-center gap-2 rounded-xl border border-line bg-white px-2.5 py-2"
              >
                <CheckCircle2
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    check.ok ? "text-emerald-500" : "text-amber-500",
                  )}
                />
                <span className="flex-1 text-[10px] font-medium text-ink">
                  {check.label}
                </span>
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-surface-soft">
                  <div
                    className={cn(
                      "h-full rounded-full",
                      check.ok ? "bg-sky-500" : "bg-amber-400",
                    )}
                    style={{ width: `${check.score}%` }}
                  />
                </div>
                <span className="w-6 text-left text-[9px] font-bold text-ink-muted">
                  {check.score}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl bg-sky-600 px-3 py-2 text-white">
            <span className="flex items-center gap-1.5 text-[10px] font-bold">
              <FileText className="h-3.5 w-3.5" />
              הפקת דוח בדיקה
            </span>
            <span className="rounded-full bg-white/20 px-2 py-0.5 text-[8px] font-bold">
              PDF
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
