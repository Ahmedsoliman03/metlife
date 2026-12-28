import PartnersView from "@/components/views/PartnersView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/partners",
  title: "Partners & Advisers | MetLife Egypt",
  description:
    "Explore MetLife Egypt bancassurance bank partnerships, exclusive agents, independent brokers, and corporate employer alliances.",
});

export default function PartnersPage() {
  return <PartnersView />;
}
