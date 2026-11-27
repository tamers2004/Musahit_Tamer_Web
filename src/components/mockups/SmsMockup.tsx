import { MessageSquare, Send } from "lucide-react";
import { cn } from "../../lib/utils";

const messages = [
  {
    text: "שלום דוד, הרכב שלך מוכן לאיסוף. תודה שפנית למוסך מרכזי.",
    time: "09:41",
    out: true,
  },
  {
    text: "תזכורת: תור לבדיקה תקופתית מחר בשעה 10:00.",
    time: "08:15",
    out: true,
  },
  {
    text: "מעולה, אגיע בזמן. תודה!",
    time: "08:22",
    out: false,
  },
];

export default function SmsMockup({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-float">
        <div className="flex items-center gap-2 border-b border-line bg-gradient-to-l from-emerald-50 to-white px-4 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-600 text-white">
            <MessageSquare className="h-4 w-4" />
          </span>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-ink">SMSender</p>
            <p className="text-[9px] text-ink-faint">הודעות ללקוחות</p>
          </div>
          <span className="rounded-full bg-emerald-100 px-2 py-1 text-[9px] font-bold text-emerald-700">
            128 נשלחו היום
          </span>
        </div>

        <div className="bg-surface-soft p-4">
          <div className="space-y-2">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex",
                  message.out ? "justify-start" : "justify-end",
                )}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3 py-2 text-[10px] leading-5 shadow-soft",
                    message.out
                      ? "rounded-tr-sm bg-white text-ink"
                      : "rounded-tl-sm bg-emerald-600 text-white",
                  )}
                >
                  <p>{message.text}</p>
                  <p
                    className={cn(
                      "mt-1 text-[8px]",
                      message.out ? "text-ink-faint" : "text-emerald-100",
                    )}
                  >
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-2xl border border-line bg-white p-1.5">
            <span className="flex-1 px-2 text-[10px] text-ink-faint">
              כתיבת הודעה חדשה…
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-600 text-white">
              <Send className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-line bg-white p-2 text-center">
              <p className="font-display text-sm font-extrabold text-emerald-700">
                98.4%
              </p>
              <p className="text-[8px] text-ink-faint">נמסרו</p>
            </div>
            <div className="rounded-xl border border-line bg-white p-2 text-center">
              <p className="font-display text-sm font-extrabold text-emerald-700">
                2.1s
              </p>
              <p className="text-[8px] text-ink-faint">זמן שליחה ממוצע</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
