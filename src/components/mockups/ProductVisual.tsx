import type { ProductSlug } from "../../data/products";
import DashboardMockup from "./DashboardMockup";
import InspectionMockup from "./InspectionMockup";
import BusinessMockup from "./BusinessMockup";
import SmsMockup from "./SmsMockup";

export default function ProductVisual({
  slug,
  className,
}: {
  slug: ProductSlug;
  className?: string;
}) {
  switch (slug) {
    case "musachit":
      return <DashboardMockup className={className} />;
    case "inspection":
      return <InspectionMockup className={className} />;
    case "ofek":
      return <BusinessMockup className={className} />;
    case "smsender":
      return <SmsMockup className={className} />;
    default:
      return null;
  }
}
