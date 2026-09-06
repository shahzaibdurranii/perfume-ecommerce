import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.women.title,
  description: seoLandingPages.women.description,
};

export default function LongLastingPerfumeWomenPakistanPage() {
  return <SEOLandingPage page={seoLandingPages.women} />;
}
