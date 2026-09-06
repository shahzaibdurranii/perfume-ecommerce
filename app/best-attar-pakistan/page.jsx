import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.attar.title,
  description: seoLandingPages.attar.description,
};

export default function BestAttarPakistanPage() {
  return <SEOLandingPage page={seoLandingPages.attar} />;
}
