import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.men.title,
  description: seoLandingPages.men.description,
};

export default function LongLastingPerfumeMenPakistanPage() {
  return <SEOLandingPage page={seoLandingPages.men} />;
}
