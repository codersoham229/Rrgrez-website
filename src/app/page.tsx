import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import OccasionSection from "@/components/OccasionSection";
import RecipientSection from "@/components/RecipientSection";
import CatalogSection from "@/components/CatalogSection";
import CollectionsSection from "@/components/CollectionsSection";
import PersonalisedSection from "@/components/PersonalisedSection";
import AboutAndGallerySection from "@/components/AboutAndGallerySection";
import Footer from "@/components/Footer";
import StoreDrawers from "@/components/StoreDrawers";
import WhatsAppBubble from "@/components/WhatsAppBubble";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8ED] text-[#292522] overflow-x-clip">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <OccasionSection />
        <RecipientSection />
        <CatalogSection />
        <CollectionsSection />
        <PersonalisedSection />
        <AboutAndGallerySection />
      </main>
      <Footer />
      <StoreDrawers />
      <WhatsAppBubble />
    </div>
  );
}
