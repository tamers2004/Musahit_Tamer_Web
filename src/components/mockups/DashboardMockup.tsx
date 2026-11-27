import {
  BarChart3,
  LayoutDashboard,
  Package,
  Receipt,
  Users,
  Wrench,
} from "lucide-react";
import { cn } from "../../lib/utils";

const nav = [
  { icon: LayoutDashboard, label: "לוח בקרה", active: true },
  { icon: Wrench, label: "כרטיסי עבודה" },
  { icon: Users, label: "לקוחות" },
  { icon: Package, label: "מלאי" },
  { icon: Receipt, label: "חשבוניות" },
  { icon: BarChart3, label: "דוחות" },
];

const rows = [
  { id: "#1042", name: "דוד כהן", car: "טויוטה קורולה", status: "בטיפול", tone: "bg-amber-100 text-amber-700" },
  { id: "#1041", name: "מרכז שירות הצפון", car: "פורד טרנזיט", status: "הושלם", tone: "bg-emerald-100 text-emerald-700" },
  { id: "#1040", name: "רונית לוי", car: "יונדאי i20", status: "ממתין", tone: "bg-sky-100 text-sky-700" },
  { id: "#1039", name: "מוסך אור", car: "מזדה 3", status: "בטיפול", tone: "bg-amber-100 text-amber-700" },
];

const bars = [42, 66, 51, 78, 60, 88, 72];

export default function DashboardMockup({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float">
        <div className="flex items-center gap-1.5 border-b border-line bg-surface-soft px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="mr-auto text-[10px] font-medium text-ink-faint">
            מוסכית 2020 · לוח בקרה
          </span>
        </div>

        <div className="flex">
          <aside className="hidden w-36 shrink-0 border-l border-line bg-surface-soft p-3 sm:block">
            <div className="mb-3 flex items-center gap-2 rounded-xl bg-white p-2 shadow-soft">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-900 text-[10px] font-bold text-white">
                מ
              </span>
              <span className="text-[11px] font-bold text-ink">מוסך מרכזי</span>
            </div>
            <nav className="space-y-1">
              {nav.map(({ icon: Icon, label, active }) => (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-medium",
                    active
                      ? "bg-brand-600 text-white"
                      : "text-ink-muted",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </div>
              ))}
            </nav>
          </aside>

          <div className="flex-1 p-3 sm:p-4">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "כרטיסי עבודה", value: "18", tone: "text-brand-700" },
                { label: "הכנסות היום", value: "₪12.4K", tone: "text-emerald-700" },
                { label: "מלאי נמוך", value: "7", tone: "text-amber-700" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-line bg-white p-2.5"
                >
                  <p className="text-[9px] font-medium text-ink-faint">
                    {stat.label}
                  </p>
                  <p className={cn("mt-1 font-display text-lg font-extrabold", stat.tone)}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-[1.5fr_1fr]">
              <div className="rounded-xl border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-ink">כרטיסי עבודה אחרונים</p>
                  <span className="text-[9px] text-brand-600">הצג הכל</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {rows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center gap-2 rounded-lg bg-surface-soft px-2 py-1.5"
                    >
                      <span className="text-[9px] font-bold text-ink-faint">{row.id}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] font-semibold text-ink">
                          {row.name}
                        </p>
                        <p className="truncate text-[9px] text-ink-faint">{row.car}</p>
                      </div>
                      <span className={cn("rounded-full px-1.5 py-0.5 text-[8px] font-bold", row.tone)}>
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-line bg-white p-3">
                <p className="text-[10px] font-bold text-ink">עומס שבועי</p>
                <div className="mt-3 flex h-24 items-end justify-between gap-1.5">
                  {bars.map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-brand-200 to-brand-500"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[8px] text-ink-faint">
                  <span>א׳</span>
                  <span>ב׳</span>
                  <span>ג׳</span>
                  <span>ד׳</span>
                  <span>ה׳</span>
                  <span>ו׳</span>
                  <span>ש׳</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
