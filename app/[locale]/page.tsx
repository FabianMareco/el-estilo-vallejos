import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import WorkshopSection, { isWorkshopActive } from '@/components/WorkshopSection';
import BiographySection from '@/components/BiographySection';
import TechniqueSection from '@/components/TechniqueSection';
import InterviewsSection from '@/components/InterviewsSection';
import ResearchSection from '@/components/ResearchSection';
import GallerySection from '@/components/GallerySection';
import SeminariosSection from '@/components/SeminariosSection';
import MerchSection from '@/components/MerchSection';
import LegacySection from '@/components/LegacySection';
import Footer from '@/components/Footer';

export default function HomePage() {
  const showWorkshop = isWorkshopActive();

  return (
    <main>
      <Navigation />
      <HeroSection showWorkshop={showWorkshop} />
      {showWorkshop && <WorkshopSection />}
      <BiographySection />
      <TechniqueSection />
      <InterviewsSection />
      <ResearchSection />
      <GallerySection />
      <SeminariosSection />
      <MerchSection />
      <LegacySection />
      <Footer />
    </main>
  );
}
