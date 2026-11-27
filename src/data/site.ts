import { photos } from "./photos";

export const site = {
  name: "אייל פתרונות תוכנה",
  legalName: "אייל פתרונות תוכנה בע״מ",
  tagline: "מנהלים את עולם הרכב. בצורה חכמה יותר.",
  phone: "03-9619611",
  phoneHref: "tel:039619611",
  email: "fd@eyalcomp.co.il",
  emailHref: "mailto:fd@eyalcomp.co.il",
  address: "מרכז עזריאלי, בניין B, הרוקמים 26, חולון",
  addressShort: "מרכז עזריאלי, חולון",
  hours: "ימים א׳–ה׳ · 08:30–17:00",
} as const;

export const navigation = [
  { label: "דף הבית", href: "/", hasMenu: false },
  { label: "מוצרים", href: "/#products", hasMenu: true },
  { label: "אודות", href: "/#about", hasMenu: false },
  { label: "שירותים", href: "/#services", hasMenu: false },
  { label: "לקוחות", href: "/#customers", hasMenu: false },
  { label: "עדכונים", href: "/#news", hasMenu: false },
  { label: "צור קשר", href: "/#contact", hasMenu: false },
] as const;

export const trustStats = [
  {
    value: "25+",
    label: "שנות ניסיון מצטבר",
    note: "בעולם מערכות התוכנה",
  },
  {
    value: "מגוון",
    label: "עסקים ואנשי מקצוע",
    note: "ממוסכים עצמאיים ועד מרכזי שירות",
  },
  {
    value: "360°",
    label: "ליווי מלא",
    note: "מהטמעה ועד תמיכה שוטפת",
  },
] as const;

export const advantages = [
  {
    icon: "experience",
    title: "ניסיון מקצועי",
    description:
      "ניסיון מצטבר של שנים בפיתוח, הטמעה ותפעול מערכות תוכנה לעסקים.",
  },
  {
    icon: "automotive",
    title: "התמחות בענף הרכב",
    description:
      "הבנה עמוקה של תהליכי העבודה במוסכים, במרכזי שירות ובמכוני בדיקה.",
  },
  {
    icon: "support",
    title: "שירות וליווי",
    description:
      "תמיכה טכנית, הדרכות והטמעה מסודרת — עם אנשים שמכירים את המערכת לעומק.",
  },
  {
    icon: "technology",
    title: "פתרונות מתקדמים",
    description:
      "מערכות, מודולים ואינטגרציות שמתאימים את עצמם לצרכים העסקיים שלכם.",
  },
] as const;

export const services = [
  {
    icon: "headset",
    title: "מרכז תמיכה Help Desk",
    description: "מענה מקצועי ומסודר לפניות תפעוליות וטכניות.",
  },
  {
    icon: "remote",
    title: "שליטה מרחוק",
    description: "טיפול מהיר מרחוק, ללא צורך בהגעה פיזית לעסק.",
  },
  {
    icon: "training",
    title: "הדרכות והטמעה",
    description: "הטמעה מדורגת והדרכת עובדים בהתאם לשגרת העבודה.",
  },
  {
    icon: "certification",
    title: "הסמכת עובדים",
    description: "הכשרה מסודרת לצוותים חדשים ולשימוש נכון במערכת.",
  },
  {
    icon: "guidance",
    title: "ליווי מקצועי",
    description: "ליווי שוטף בבחירת המודולים ובהתאמת המערכת לעסק.",
  },
  {
    icon: "customer",
    title: "שירות לקוחות",
    description: "יחס אישי, זמינות וקשיבות לאורך כל תקופת העבודה.",
  },
] as const;

export const integrations = [
  "סליקת אשראי באמצעות Cardcom",
  "מודולים והרחבות למוסכית",
  "פתרונות לניהול לקוחות",
  "ממשקים למערכות חיצוניות",
  "פתרונות תפעוליים למרכזי שירות",
] as const;

export const customers = [
  "מוסכים מורשים",
  "מרכזי שירות",
  "מכוני בדיקת רכב",
  "עסקי רכב",
  "מנהלי ציי רכב",
  "נותני שירות",
] as const;

export const updates = [
  {
    date: "2026-11-10",
    category: "מודול חדש",
    title: "ניהול מלאי חכם יותר",
    description:
      "שיפורים בניהול חלפים ובקרת מלאי, עם התראות ברורות יותר על חוסרים.",
    tag: "מוסכית 2020",
    image: photos.carUnderside,
  },
  {
    date: "2026-10-22",
    category: "אינטגרציה",
    title: "חיבור חלק יותר לסליקת אשראי",
    description:
      "תהליך סליקה נוח ומסודר יותר באמצעות Cardcom, ישירות מתוך המערכת.",
    tag: "תשלומים",
    image: photos.salesCustomer,
  },
  {
    date: "2026-09-14",
    category: "עדכון מוצר",
    title: "דוחות ותובנות משופרים",
    description:
      "תצוגת דוחות ברורה יותר, עם דגש על בקרה תפעולית יומיומית.",
    tag: "דוחות",
    image: photos.engineerOffice,
  },
] as const;

export const faqs = [
  {
    question: "האם המערכת מתאימה גם למוסך קטן?",
    answer:
      "כן. הפתרונות שלנו מותאמים לעסקים בגדלים שונים — ממוסך עצמאי ועד רשת מרכזי שירות. את היקף המודולים מגדירים יחד לפי הצרכים בפועל.",
  },
  {
    question: "איך מתבצעת ההטמעה?",
    answer:
      "ההטמעה מתבצעת בשלבים: אפיון צרכים, הגדרת המערכת, העברת נתונים, הדרכת עובדים וליווי לאחר ההפעלה. לאורך התהליך יש איש קשר מקצועי.",
  },
  {
    question: "האם ניתן לעבוד גם בענן וגם בסביבה מקומית?",
    answer:
      "הפתרונות תומכים בעבודה בסביבה מקומית ובענן, בהתאם לתשתית ולצרכים של העסק. נשמח להתאים את מודל העבודה המתאים לכם.",
  },
  {
    question: "אילו ממשקים ואינטגרציות זמינים?",
    answer:
      "קיימים מודולים והרחבות למוסכית, סליקת אשראי, ניהול לקוחות וממשקים למערכות חיצוניות. פרטים מלאים נמסרים במסגרת תיאום הדגמה.",
  },
] as const;
