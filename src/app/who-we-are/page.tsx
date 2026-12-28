import WhoWeAreView from "@/components/views/WhoWeAreView";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/who-we-are",
  title: "Who We Are & Egypt Branches | MetLife Egypt",
  description:
    "Serving Egypt since 1997 with 150+ years of global experience, 270,000+ protected customers, and 11 branches across Cairo, Alexandria, Delta, and Upper Egypt.",
});

export default function WhoWeArePage() {
  return <WhoWeAreView />;
}
