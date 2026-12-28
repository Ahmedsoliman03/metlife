import HelpView from "@/components/views/HelpView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/help",
  title: "How We Can Help You — Claims & Medical Network | MetLife Egypt",
  description:
    "Search 3,227+ approved Egyptian medical providers, track claims, review medical prior approval rules, explore 7 payment channels, and download 33 official forms.",
});

export default function HelpPage() {
  return <HelpView />;
}
