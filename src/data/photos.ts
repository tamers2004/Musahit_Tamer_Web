export interface PhotoAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  position?: string;
}

export const photos = {
  heroGarage: {
    src: "images/hero-garage.webp",
    width: 1919,
    height: 1079,
    alt: "רכב לבן מורם על ליפט במוסך מודרני",
  },
  heroGarageSmall: {
    src: "images/hero-garage-sm.webp",
    width: 959,
    height: 539,
    alt: "רכב מורם על ליפט במוסך מקצועי",
  },
  workshopWide: {
    src: "images/workshop-wide.webp",
    width: 1599,
    height: 1066,
    alt: "חלל מוסך מודרני עם עמדות עבודה וציוד מקצועי",
  },
  mechanicsWorking: {
    src: "images/mechanics-working.webp",
    width: 1199,
    height: 799,
    alt: "שני מכונאים עובדים יחד על רכב במוסך",
  },
  inspectionLift: {
    src: "images/inspection-lift.webp",
    width: 1199,
    height: 799,
    alt: "מכונאי בודק רכב מורם על ליפט במכון בדיקות",
  },
  inspectionWheel: {
    src: "images/inspection-wheel.webp",
    width: 999,
    height: 738,
    alt: "בדיקת גלגל רכב על ליפט",
    position: "center",
  },
  showroomConsult: {
    src: "images/showroom-consult.webp",
    width: 1199,
    height: 674,
    alt: "איש שירות מסביר ללקוח על רכב באולם תצוגה",
  },
  mechanicTablet: {
    src: "images/mechanic-tablet.webp",
    width: 899,
    height: 1349,
    alt: "מכונאי עם טאבלט מאבחן רכב במוסך",
    position: "center 32%",
  },
  diagnosticTablet: {
    src: "images/diagnostic-tablet.webp",
    width: 1199,
    height: 799,
    alt: "טאבלט אבחון בשימוש בתוך רכב",
  },
  laptopInCar: {
    src: "images/laptop-in-car.webp",
    width: 899,
    height: 1349,
    alt: "עבודה על מחשב נייד בתוך רכב",
    position: "center 35%",
  },
  engineerOffice: {
    src: "images/engineer-office.webp",
    width: 1199,
    height: 799,
    alt: "איש מקצוע עובד מול שני מסכים במשרד",
  },
  salesCustomer: {
    src: "images/sales-customer.webp",
    width: 1199,
    height: 799,
    alt: "איש מכירות משוחח עם לקוח ליד רכב",
  },
  luxuryGarage: {
    src: "images/luxury-garage.webp",
    width: 1599,
    height: 1066,
    alt: "רכבי יוקרה במוסך תצוגה מודרני",
  },
  carUnderside: {
    src: "images/car-underside.webp",
    width: 1199,
    height: 674,
    alt: "בדיקת תחתית רכב מורם על ליפט",
  },
  mechanicUnderCar: {
    src: "images/mechanic-under-car.webp",
    width: 899,
    height: 1349,
    alt: "מכונאי עובד מתחת לרכב מורם",
    position: "center 40%",
  },
  reception: {
    src: "images/reception.webp",
    width: 899,
    height: 1352,
    alt: "דלפק קבלה של מרכז שירות רכב",
    position: "center 45%",
  },
  showroomSuv: {
    src: "images/showroom-suv.webp",
    width: 899,
    height: 1349,
    alt: "רכב שטח שחור באולם תצוגה מודרני",
    position: "center 40%",
  },
  inspectionUnderside: {
    src: "images/inspection-underside.webp",
    width: 1199,
    height: 799,
    alt: "בדיקה חזותית של תחתית הרכב",
  },
  diagnosticTool: {
    src: "images/diagnostic-tool.webp",
    width: 899,
    height: 1349,
    alt: "מכונאי משתמש בכלי אבחון מקצועי",
    position: "center 35%",
  },
  mechanicGarage: {
    src: "images/mechanic-garage.webp",
    width: 1199,
    height: 799,
    alt: "מכונאי עובד במוסך עם ציוד מקצועי",
    position: "center",
  },
} satisfies Record<string, PhotoAsset>;
