import { FileText, TrendingUp, Users } from "lucide-react";
import { cn } from "../../lib/utils";

const columns = [
  {
    title: "מסמכים",
    icon: FileText,
    tone: "text-indigo-600",
    items: ["הצעת מחיר #221", "חוזה שירות", "חשבונית #118"],
  },
  {
    title: "לקוחות",
    icon: Users,
    tone: "text-violet-600",
    items: ["סטודיו אור", "קבוצת דרום", "מפעלי הצפון"],
  },
  {
    title: "מכירות",
    icon: TrendingUp,
    tone: "text-indigo-600",
    items: ["₪18,400", "₪9,250", "₪24,900"],
  },
];

export default function BusinessMockup({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float">
        <div className="flex items-center justify-between border-b border-line bg-gradient-to-l from-indigo-50 to-white px-4 py-3">
          <div>
            <p className="text-[11px] font-bold text-ink">אופק פתרונות</p>
            <p className="text-[9px] text-ink-faint">סקירה עסקית · חודש נוכחי</p>
          </div>
          <span className="rounded-full bg-indigo-100 px-2 py-1 text-[9px] font-bold text-indigo-700">
            +12.6%
          </span>
        </div>

        <div className="p-4">
          <div className="grid grid-cols-3 gap-2">
            {columns.map((column) => {
              const Icon = column.icon;
              return (
                <div
                  key={column.title}
                  className="rounded-2xl border border-line bg-surface-soft p-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className={cn("h-3.5 w-3.5", column.tone)} />
                    <p className="text-[10px] font-bold text-ink">{column.title}</p>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {column.items.map((item) => (
                      <div
                        key={item}
                        className="truncate rounded-lg bg-white px-2 py-1.5 text-[9px] font-medium text-ink-muted shadow-soft"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 rounded-2xl border border-line bg-white p-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-ink">התקדמות מכירות</p>
              <span className="text-[9px] text-ink-faint">6 חודשים אחרונים</span>
            </div>
            <div className="mt-3 flex h-20 items-end gap-2">
              {[38, 55, 47, 70, 62, 86].map((height, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-indigo-200 to-indigo-500"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[8px] text-ink-faint">{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
