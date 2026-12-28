import BusinessesView from "@/components/views/BusinessesView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/businesses",
  title: "Business Solutions & Employee Benefits | MetLife Egypt",
  description:
    "Tailor-made and SME employee benefits, Pension Defined Contribution plans, Group Credit Life, and the MetLife OneShield app for companies in Egypt.",
});

export default function BusinessesPage() {
  return <BusinessesView />;
}
