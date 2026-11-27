import { getProduct, type ProductSlug } from "../../data/products";
import { cn } from "../../lib/utils";

function MusachitArt({ fillId }: { fillId: string }) {
  return (
    <g>
      <circle
        cx="200"
        cy="160"
        r="116"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeDasharray="3 8"
      />
      <circle cx="200" cy="160" r="86" stroke="currentColor" strokeOpacity="0.22" />
      <circle
        cx="200"
        cy="160"
        r="56"
        fill={`url(#${fillId})`}
        stroke="currentColor"
        strokeOpacity="0.35"
      />
      <rect
        x="172"
        y="132"
        width="56"
        height="56"
        rx="16"
        fill="currentColor"
        fillOpacity="0.9"
        transform="rotate(14 200 160)"
      />
      <circle cx="200" cy="160" r="13" fill="white" fillOpacity="0.9" />
      <circle cx="316" cy="160" r="7" fill="currentColor" />
      <circle cx="84" cy="160" r="5" fill="currentColor" fillOpacity="0.55" />
      <circle cx="200" cy="44" r="5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="200" cy="276" r="6" fill="currentColor" fillOpacity="0.35" />
      <g fill="currentColor" fillOpacity="0.7">
        <rect x="296" y="238" width="8" height="22" rx="4" />
        <rect x="310" y="222" width="8" height="38" rx="4" />
        <rect x="324" y="230" width="8" height="30" rx="4" />
      </g>
      <g fill="currentColor" fillOpacity="0.4">
        <rect x="58" y="92" width="44" height="8" rx="4" />
        <rect x="58" y="108" width="28" height="8" rx="4" />
      </g>
    </g>
  );
}

function InspectionArt({ fillId }: { fillId: string }) {
  return (
    <g>
      <path
        d="M104 210 A96 96 0 0 1 296 210"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path
        d="M104 210 A96 96 0 0 1 244 116"
        stroke="currentColor"
        strokeOpacity="0.9"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round">
        <path d="M112 178 l-10 4" />
        <path d="M132 148 l-8 -7" />
        <path d="M162 124 l-5 -10" />
        <path d="M200 114 v-12" />
        <path d="M238 124 l5 -10" />
        <path d="M268 148 l8 -7" />
        <path d="M288 178 l10 4" />
      </g>
      <path
        d="M200 120 L236 140 V180 L200 200 L164 180 V140 Z"
        fill={`url(#${fillId})`}
        stroke="currentColor"
        strokeOpacity="0.4"
      />
      <circle cx="200" cy="160" r="10" fill="currentColor" fillOpacity="0.85" />
      <circle cx="200" cy="244" r="6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="300" cy="238" r="5" fill="currentColor" fillOpacity="0.35" />
      <circle cx="100" cy="244" r="4" fill="currentColor" fillOpacity="0.3" />
      <g fill="currentColor" fillOpacity="0.55">
        <rect x="286" y="70" width="40" height="8" rx="4" />
        <rect x="286" y="86" width="24" height="8" rx="4" />
      </g>
    </g>
  );
}

function OfekArt({ fillId }: { fillId: string }) {
  return (
    <g>
      <circle
        cx="200"
        cy="168"
        r="132"
        stroke="currentColor"
        strokeOpacity="0.12"
        strokeDasharray="3 8"
      />
      <path
        d="M200 78 L304 138 L200 198 L96 138 Z"
        fill={`url(#${fillId})`}
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      <path
        d="M200 122 L304 182 L200 242 L96 182 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeOpacity="0.32"
      />
      <path
        d="M200 166 L304 226 L200 286 L96 226 Z"
        fill="currentColor"
        fillOpacity="0.05"
        stroke="currentColor"
        strokeOpacity="0.22"
      />
      <circle cx="200" cy="138" r="10" fill="currentColor" fillOpacity="0.85" />
      <circle cx="200" cy="182" r="7" fill="currentColor" fillOpacity="0.55" />
      <circle cx="200" cy="226" r="5" fill="currentColor" fillOpacity="0.35" />
      <circle cx="332" cy="168" r="6" fill="currentColor" fillOpacity="0.45" />
      <circle cx="68" cy="168" r="4" fill="currentColor" fillOpacity="0.3" />
      <g fill="currentColor" fillOpacity="0.5">
        <rect x="292" y="66" width="42" height="8" rx="4" />
        <rect x="292" y="82" width="26" height="8" rx="4" />
      </g>
    </g>
  );
}

function SmsArt({ fillId }: { fillId: string }) {
  return (
    <g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path
          d="M88 240 A112 112 0 0 1 200 128"
          strokeOpacity="0.7"
          strokeWidth="10"
        />
        <path
          d="M118 240 A82 82 0 0 1 200 158"
          strokeOpacity="0.42"
          strokeWidth="10"
        />
        <path
          d="M148 240 A52 52 0 0 1 200 188"
          strokeOpacity="0.22"
          strokeWidth="10"
        />
      </g>
      <circle cx="88" cy="240" r="12" fill="currentColor" fillOpacity="0.9" />
      <circle cx="240" cy="128" r="6" fill="currentColor" fillOpacity="0.6" />
      <circle cx="258" cy="152" r="4" fill="currentColor" fillOpacity="0.4" />
      <circle cx="270" cy="178" r="3" fill="currentColor" fillOpacity="0.3" />
      <rect
        x="230"
        y="198"
        width="92"
        height="54"
        rx="18"
        fill={`url(#${fillId})`}
        stroke="currentColor"
        strokeOpacity="0.3"
      />
      <circle cx="258" cy="225" r="4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="276" cy="225" r="4" fill="currentColor" fillOpacity="0.5" />
      <circle cx="294" cy="225" r="4" fill="currentColor" fillOpacity="0.3" />
      <path d="M250 252 l-6 14 l16 -10" fill="currentColor" fillOpacity="0.18" />
      <g fill="currentColor" fillOpacity="0.45">
        <rect x="60" y="80" width="42" height="8" rx="4" />
        <rect x="60" y="96" width="24" height="8" rx="4" />
      </g>
    </g>
  );
}

export default function AbstractVisual({
  slug,
  className,
}: {
  slug: ProductSlug;
  className?: string;
}) {
  const accent = getProduct(slug)?.accent;
  const gradient = cn(
    "from-brand-500 to-brand-800",
    accent?.from,
    accent?.to,
  );
  const soft = accent?.soft ?? "bg-brand-50";
  const text = accent?.text ?? "text-brand-700";
  const fillId = `abstract-fill-${slug}`;

  return (
    <div
      className={cn(
        "relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border border-line bg-white shadow-float",
        className,
      )}
    >
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-[0.08]", gradient)} />
      <div className="absolute inset-0 bg-grid opacity-50" />
      <div
        className={cn(
          "absolute -left-16 -top-16 h-56 w-56 rounded-full opacity-60 blur-3xl",
          soft,
        )}
      />
      <div
        className={cn(
          "absolute -bottom-20 -right-12 h-64 w-64 rounded-full opacity-50 blur-3xl",
          soft,
        )}
      />

      <svg
        viewBox="0 0 400 320"
        className={cn("absolute inset-0 h-full w-full", text)}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        {slug === "musachit" ? <MusachitArt fillId={fillId} /> : null}
        {slug === "inspection" ? <InspectionArt fillId={fillId} /> : null}
        {slug === "ofek" ? <OfekArt fillId={fillId} /> : null}
        {slug === "smsender" ? <SmsArt fillId={fillId} /> : null}
      </svg>

      <div
        className={cn(
          "absolute right-6 top-6 h-2.5 w-2.5 rounded-full bg-gradient-to-br",
          gradient,
        )}
      />
      <div
        className={cn(
          "absolute bottom-8 left-7 h-4 w-4 rotate-12 rounded-md bg-gradient-to-br opacity-70",
          gradient,
        )}
      />
      <div className="absolute left-1/2 top-7 h-2 w-2 rounded-full bg-ink/20" />
    </div>
  );
}
