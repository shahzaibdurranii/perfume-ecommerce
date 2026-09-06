import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.chanel.title,
  description: seoLandingPages.chanel.description,
};

export default function ChanelImpressionClonePakistanPage() {
  return <SEOLandingPage page={seoLandingPages.chanel} />;
}
