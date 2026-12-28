import IndividualsView from "@/components/views/IndividualsView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/individuals",
  title: "Individuals Insurance, Savings & Health | MetLife Egypt",
  description:
    "Discover MetLife Egypt individual plans: New Term Life, Indexa, International Wealth Builder (IWB), Super Saver, Awladna Child Care, El Khomase, and Critical Care.",
});

export default function IndividualsPage() {
  return <IndividualsView />;
}
