import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.lattafa.title,
  description: seoLandingPages.lattafa.description,
};

export default function BestLattafaPerfumePakistanPage() {
  return <SEOLandingPage page={seoLandingPages.lattafa} />;
}
