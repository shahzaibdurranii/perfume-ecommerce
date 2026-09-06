import SEOLandingPage from "@/components/SEOLandingPage";
import { seoLandingPages } from "@/data/seoLandingPages";

export const metadata = {
  title: seoLandingPages.rasasi.title,
  description: seoLandingPages.rasasi.description,
};

export default function BestRasasiPerfumePricePakistanPage() {
  return <SEOLandingPage page={seoLandingPages.rasasi} />;
}
