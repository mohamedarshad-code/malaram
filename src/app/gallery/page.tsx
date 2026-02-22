'use client';

import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import GalleryGrid from '@/components/GalleryGrid';
import CTABanner from '@/components/CTABanner';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800&h=600&fit=crop', alt: 'Elegant buffet arrangement with warm lighting', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=1000&fit=crop', alt: 'Fine dining table setup for a grand celebration', width: 800, height: 1000 },
  { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&h=800&fit=crop', alt: 'Colourful vegetarian curry platter', width: 800, height: 800 },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop', alt: 'Wedding celebration with floral decorations', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=1000&fit=crop', alt: 'Authentic North Indian vegetarian thali', width: 800, height: 1000 },
  { src: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800&h=600&fit=crop', alt: 'Assorted Indian desserts display', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=800&h=800&fit=crop', alt: 'South Indian dosa being prepared on a griddle', width: 800, height: 800 },
  { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop', alt: 'Premium kitchen with professional chefs at work', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&h=1000&fit=crop', alt: 'Culinary team preparing a banquet spread', width: 800, height: 1000 },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop', alt: 'Beautifully plated vegetarian appetiser', width: 800, height: 600 },
  { src: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=800&fit=crop', alt: 'Elegant food presentation on marble table', width: 800, height: 800 },
  { src: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=600&fit=crop', alt: 'Grand banquet hall with elaborate table settings', width: 800, height: 600 },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-deep-green overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs uppercase tracking-[6px] font-medium mb-4">Visual Feast</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight mb-6">
              Moments of<br /><span className="text-muted-gold-light">Grandeur</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              A visual journey through our most stunning events, exquisite dishes, and the artistry that defines every Malaram&apos;s experience.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Our Portfolio" subtitle="Gallery">
              Every image tells a story of passion, precision, and unforgettable celebrations.
            </SectionHeading>
          </AnimatedSection>

          <GalleryGrid images={galleryImages} />
        </div>
      </section>

      <CTABanner
        title="Inspired by What You See?"
        subtitle="Let us create the same magic for your next event. Get in touch to discuss your vision."
        buttonText="Plan Your Event"
      />
    </>
  );
}
