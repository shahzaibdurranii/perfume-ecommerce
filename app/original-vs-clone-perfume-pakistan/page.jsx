import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.originalVsClone.title,
  description: seoLandingPages.originalVsClone.description,
};

export default function OriginalVsClonePerfumePakistanPage() {
  return <SEOLandingPage page={seoLandingPages.originalVsClone} />;
}
