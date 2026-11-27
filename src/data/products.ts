import { photos, type PhotoAsset } from "./photos";

export type ProductSlug = "musachit" | "inspection" | "ofek" | "smsender";

export interface Product {
  slug: ProductSlug;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  features: string[];
  benefits: { title: string; description: string }[];
  image: PhotoAsset;
  secondaryImage: PhotoAsset;
  accent: {
    from: string;
    to: string;
    soft: string;
    text: string;
    ring: string;
  };
}

export const products: Product[] = [
  {
    slug: "musachit",
    name: "מוסכית 2020",
    shortName: "מוסכית",
    category: "ניהול מוסכים ומרכזי שירות",
    tagline: "כל הפעילות העסקית והתפעולית. במקום אחד.",
    description:
      "מערכת מקצועית לניהול מוסכים ומרכזי שירות, המאפשרת לנהל את הפעילות העסקית והתפעולית במקום אחד.",
    longDescription:
      "מוסכית 2020 מרכזת את כל תהליכי העבודה של המוסך — מכרטיס העבודה הראשון ועד החשבונית והתשלום. המערכת בנויה לעבודה יומיומית עמוסה, עם בקרה ברורה על לקוחות, רכבים, מלאי וחלפים, וממשקים שמחברים את כל חלקי העסק.",
    features: [
      "ניהול כרטיסי עבודה",
      "ניהול לקוחות ורכבים",
      "ניהול מלאי וחלפים",
      "ניהול חשבוניות ותשלומים",
      "דוחות ובקרה",
      "ניהול מרכזי שירות",
      "ממשקים ואינטגרציות",
      "עבודה בסביבה מקומית ובענן",
      "תמיכה במובייל ובטאבלטים",
    ],
    benefits: [
      {
        title: "סדר בעבודה היומיומית",
        description: "כרטיסי עבודה, משימות ומעקב אחר סטטוסים במקום אחד.",
      },
      {
        title: "שליטה פיננסית",
        description: "חשבוניות, תשלומים וסליקה מחוברים לתהליך העבודה.",
      },
      {
        title: "מלאי מדויק",
        description: "בקרת חלפים והתראות שמצמצמות חוסרים ועיכובים.",
      },
    ],
    image: photos.mechanicsWorking,
    secondaryImage: photos.diagnosticTablet,
    accent: {
      from: "from-brand-500",
      to: "to-brand-800",
      soft: "bg-brand-50",
      text: "text-brand-700",
      ring: "ring-brand-200",
    },
  },
  {
    slug: "inspection",
    name: "מערכת בדיקת קנייה לרכב",
    shortName: "בדיקת קנייה",
    category: "מכוני בדיקות רכב",
    tagline: "בדיקה מקצועית. תוצאה ברורה.",
    description:
      "מערכת מקצועית למכוני בדיקות רכב, המייעלת את תהליך הבדיקה ומרכזת את המידע בצורה ברורה ומדויקת.",
    longDescription:
      "המערכת מלווה את הבודק לאורך כל תהליך הבדיקה — מהזנת הממצאים ועד להפקת דוח מסודר. היא מרכזת ליקויים, מחשבת ציונים ומציגה תמונה ברורה ללקוח, עם תיעוד מלא שניתן לחזור אליו בכל רגע.",
    features: [
      "טופסי בדיקה מסודרים",
      "ריכוז ליקויים",
      "ציונים משוכללים",
      "דוחות וגרפים",
      "הפקת תוצאות בדיקה",
    ],
    benefits: [
      {
        title: "תהליך בדיקה אחיד",
        description: "טפסים ברורים שמבטיחים כיסוי מלא של כל סעיפי הבדיקה.",
      },
      {
        title: "דוח מקצועי ללקוח",
        description: "תוצאות ברורות, מתועדות וקלות להסבר.",
      },
      {
        title: "פחות עבודה ידנית",
        description: "חישוב ציונים וריכוז ממצאים מתבצעים אוטומטית.",
      },
    ],
    image: photos.inspectionLift,
    secondaryImage: photos.mechanicUnderCar,
    accent: {
      from: "from-sky-500",
      to: "to-cyan-700",
      soft: "bg-sky-50",
      text: "text-sky-700",
      ring: "ring-sky-200",
    },
  },
  {
    slug: "ofek",
    name: "אופק פתרונות",
    shortName: "אופק",
    category: "ניהול עסקים",
    tagline: "ניהול העסק. בלי להיתקע בניירת.",
    description:
      "פתרון תוכנה לניהול עסקים, המאפשר לנהל מסמכים, לקוחות, מכירות ופעילות עסקית בצורה יעילה.",
    longDescription:
      "אופק מרכזת את הפעילות העסקית השוטפת — מסמכים, לקוחות, מכירות ומעקבים — בממשק אחד פשוט לתפעול. היא מתאימה לעסקים שרוצים סדר, שקיפות וזרימת עבודה ברורה, בלי להסתבך עם מערכות מסורבלות.",
    features: [
      "ניהול מסמכים",
      "ניהול לקוחות",
      "ניהול מכירות",
      "מעקב פעילות עסקית",
      "דוחות ניהוליים",
    ],
    benefits: [
      {
        title: "כל המידע במקום אחד",
        description: "מסמכים, לקוחות ומכירות מרוכזים ונגישים.",
      },
      {
        title: "זרימת עבודה ברורה",
        description: "תהליכים מסודרים שמפחיתים טעויות וכפילויות.",
      },
      {
        title: "תמונת מצב עסקית",
        description: "דוחות שמסייעים לקבל החלטות מתוך נתונים.",
      },
    ],
    image: photos.showroomConsult,
    secondaryImage: photos.salesCustomer,
    accent: {
      from: "from-indigo-500",
      to: "to-violet-700",
      soft: "bg-indigo-50",
      text: "text-indigo-700",
      ring: "ring-indigo-200",
    },
  },
  {
    slug: "smsender",
    name: "SMSender",
    shortName: "SMSender",
    category: "הודעות ותקשורת",
    tagline: "ההודעה הנכונה. בזמן הנכון.",
    description:
      "פתרון לשליחת הודעות SMS ישירות ממערכות התוכנה, לתזכורות, עדכונים והודעות ללקוחות.",
    longDescription:
      "SMSender מחבר את מערכות התוכנה לערוץ הודעות ישיר ופשוט. תזכורות לתורים, עדכונים על סטטוס עבודה והודעות שירות ללקוחות — נשלחות מתוך המערכת, בלי עבודה כפולה ובלי ליצור קשר ידני עם כל לקוח.",
    features: [
      "שליחת הודעות SMS",
      "תזכורות אוטומטיות",
      "עדכונים ללקוחות",
      "חיבור ישיר למערכות",
      "הודעות שירות",
    ],
    benefits: [
      {
        title: "תקשורת ישירה",
        description: "הודעות מגיעות ללקוח בזמן, ישירות מהמערכת.",
      },
      {
        title: "פחות שיחות חוזרות",
        description: "תזכורות ועדכונים מצמצמים בירורים מיותרים.",
      },
      {
        title: "חוויית שירות טובה",
        description: "לקוחות מעודכנים ומרגישים שהעסק איתם.",
      },
    ],
    image: photos.mechanicTablet,
    secondaryImage: photos.laptopInCar,
    accent: {
      from: "from-emerald-500",
      to: "to-teal-700",
      soft: "bg-emerald-50",
      text: "text-emerald-700",
      ring: "ring-emerald-200",
    },
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
