import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.creed.title,
  description: seoLandingPages.creed.description,
};

export default function CreedImpressionPricePakistanPage() {
  return <SEOLandingPage page={seoLandingPages.creed} />;
}
