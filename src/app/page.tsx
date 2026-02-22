'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Utensils, Users, Calendar, Sparkles } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import StatsCounter from '@/components/StatsCounter';
import CTABanner from '@/components/CTABanner';

const stats = [
  { value: 35, suffix: '+', label: 'Years of Legacy' },
  { value: 10000, suffix: '+', label: 'Events Served' },
  { value: 5000, suffix: '+', label: 'Happy Clients' },
  { value: 500, suffix: '+', label: 'Menu Options' },
];

const services = [
  {
    icon: Sparkles,
    title: 'Wedding Catering',
    description: 'Transform your special day with exquisite vegetarian spreads that delight every guest and create lasting memories.',
  },
  {
    icon: Users,
    title: 'Corporate Events',
    description: 'Elevate your business gatherings with professionally curated menus that impress clients and energise teams.',
  },
  {
    icon: Calendar,
    title: 'Private Celebrations',
    description: 'From intimate family gatherings to grand celebrations, we craft bespoke dining experiences tailored to your vision.',
  },
];

const menuHighlights = [
  {
    title: 'South Indian Classics',
    image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600&h=400&fit=crop',
    items: ['Masala Dosa', 'Idli Sambar', 'Chettinad Specials'],
  },
  {
    title: 'North Indian Delicacies',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop',
    items: ['Paneer Tikka', 'Dal Makhani', 'Naan Varieties'],
  },
  {
    title: 'Royal Desserts',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop',
    items: ['Gulab Jamun', 'Ras Malai', 'Jalebi'],
  },
];

const galleryPreview = [
  { src: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop', alt: 'Elegant buffet arrangement' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop', alt: 'Fine dining setup' },
  { src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop', alt: 'Vegetarian cuisine platter' },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop', alt: 'Wedding celebration decor' },
];

export default function Home() {
  return (
    <>
      {/* ============== HERO SECTION ============== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555244162-803834f70033?w=1920&h=1080&fit=crop"
          alt="Premium vegetarian catering by Malaram's"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 z-[5]" />
        <div className="hero-overlay absolute inset-0 z-10" />

        <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs sm:text-sm uppercase tracking-[6px] font-medium mb-6">
              Since 1988 · Chennai&apos;s Finest
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white font-[family-name:var(--font-heading)] leading-[1.1] mb-6">
              Crafting Culinary
              <br />
              <span className="text-muted-gold-light">Masterpieces</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Where tradition meets elegance. Premium vegetarian catering for weddings, 
              corporate events, and celebrations that deserve nothing but the extraordinary.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-muted-gold hover:bg-muted-gold-light text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105"
              >
                Plan Your Event
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:bg-white/10"
              >
                Explore Our Menu
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ============== STATS SECTION ============== */}
      <section className="py-16 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StatsCounter stats={stats} />
        </div>
      </section>

      {/* ============== ABOUT PREVIEW ============== */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=700&fit=crop"
                  alt="Malaram's Caterers serving excellence"
                  width={600}
                  height={700}
                  className="rounded-2xl object-cover w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-muted-gold text-white rounded-2xl p-6 shadow-lg hidden md:block">
                  <p className="text-3xl font-bold font-[family-name:var(--font-heading)]">35+</p>
                  <p className="text-sm uppercase tracking-[2px]">Years Legacy</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-xs uppercase tracking-[4px] text-muted-gold font-semibold mb-3">
                Our Story
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-deep-green mb-6 leading-tight">
                A Legacy of Flavour & Grace
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  Since 1988, Malaram&apos;s Caterers has been the cornerstone of Chennai&apos;s 
                  finest vegetarian dining experiences. What began as a family passion for 
                  authentic cuisine has evolved into one of the city&apos;s most trusted 
                  catering services.
                </p>
                <p>
                  Our team of skilled Indian and international chefs meticulously crafts 
                  each dish, blending time-honoured recipes with contemporary presentation 
                  to create experiences that captivate both the palate and the eye.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-deep-green font-semibold mt-8 hover:text-muted-gold transition-colors group"
              >
                Discover Our Story
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ============== SERVICES SECTION ============== */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Our Services" subtitle="What We Offer">
              From grand weddings to intimate gatherings, we bring the same dedication to 
              excellence and attention to detail to every event we serve.
            </SectionHeading>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-deep-green font-semibold hover:text-muted-gold transition-colors group"
            >
              View All Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ============== MENU HIGHLIGHTS ============== */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Taste the Tradition" subtitle="Menu Highlights">
              A curated selection from our extensive menu, featuring the finest 
              vegetarian cuisine from across India and beyond.
            </SectionHeading>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menuHighlights.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.1}>
                <div className="group rounded-2xl overflow-hidden bg-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] transition-all duration-500">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-green/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <Utensils size={16} className="text-muted-gold-light mb-1" />
                      <h3 className="text-xl font-bold text-white font-[family-name:var(--font-heading)]">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-2">
                      {item.items.map((dish) => (
                        <li key={dish} className="flex items-center gap-2 text-sm text-charcoal-light">
                          <span className="w-1.5 h-1.5 rounded-full bg-muted-gold" />
                          {dish}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-deep-green hover:bg-deep-green-light text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Explore Full Menu
              <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ============== GALLERY PREVIEW ============== */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="A Glimpse of Grandeur" subtitle="Our Gallery">
              Capturing the essence of unforgettable celebrations and exquisite presentations.
            </SectionHeading>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryPreview.map((img, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-deep-green/0 group-hover:bg-deep-green/30 transition-all duration-500" />
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-deep-green font-semibold hover:text-muted-gold transition-colors group"
            >
              View Full Gallery
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ============== CTA SECTION ============== */}
      <CTABanner
        title="Ready to Create an Unforgettable Experience?"
        subtitle="Let us bring our 35+ years of culinary excellence to your next celebration. Every dish, a masterpiece. Every event, extraordinary."
        buttonText="Start Planning Your Event"
        buttonHref="/contact"
      />
    </>
  );
}
