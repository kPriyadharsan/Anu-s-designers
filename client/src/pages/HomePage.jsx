import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { SareeCinematicStory } from '../components/sections/SareeCinematicStory.jsx';
import { BrandIntroSection } from '../components/sections/BrandIntroSection.jsx';
import { CraftsmanshipSection } from '../components/sections/CraftsmanshipSection.jsx';
import { ServicesPreviewSection } from '../components/sections/ServicesPreviewSection.jsx';
import { GalleryPreviewSection } from '../components/sections/GalleryPreviewSection.jsx';
import { BrandStatementSection } from '../components/sections/BrandStatementSection.jsx';
import { EnquiryCtaSection } from '../components/sections/EnquiryCtaSection.jsx';

export function HomePage() {
  useDocumentTitle(
    "Anu's Designers — Ladies Tailoring & Hand Embroidery | Salem",
    "Anu's Designers offers ladies tailoring and hand embroidery works in Salem, Tamil Nadu. Browse real studio photos and send an enquiry."
  );

  return (
    <>
      <SareeCinematicStory />
      <BrandIntroSection />
      <CraftsmanshipSection />
      <ServicesPreviewSection />
      <GalleryPreviewSection />
      <BrandStatementSection />
      <EnquiryCtaSection />
    </>
  );
}

export default HomePage;
