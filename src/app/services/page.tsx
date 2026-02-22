'use client';

import { Sparkles, Users, PartyPopper, UtensilsCrossed, ClipboardList } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import ServiceCard from '@/components/ServiceCard';
import CTABanner from '@/components/CTABanner';

const services = [
  {
    icon: Sparkles,
    title: 'Wedding Catering',
    description:
      'Your wedding day deserves nothing but perfection. We design elaborate vegetarian spreads that honour tradition while delighting modern palates. From intimate ceremonies to grand celebrations of 5000+ guests, every detail is curated to create a dining experience as memorable as the occasion itself.',
  },
  {
    icon: Users,
    title: 'Corporate Events',
    description:
      'Elevate your corporate gatherings with refined vegetarian cuisine. Whether it\'s an executive boardroom lunch, a product launch, or an annual gala dinner, we deliver impeccable service and outstanding food that reflects your company\'s commitment to excellence.',
  },
  {
    icon: PartyPopper,
    title: 'Private Celebrations',
    description:
      'Birthdays, anniversaries, house-warmings, baby showers — every milestone deserves a feast. We bring the spirit of celebration to your private events with personalised menus, elegant setups, and warm hospitality that makes everyone feel at home.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Buffet & Live Counters',
    description:
      'Add a touch of theatre to your event with our stunning live cooking stations. Watch expert chefs prepare dosas, chaats, pasta, and specialty dishes right before your eyes. Our buffet setups are designed for visual impact and smooth flow, ensuring every guest enjoys a seamless dining experience.',
  },
  {
    icon: ClipboardList,
    title: 'Custom Menu Planning',
    description:
      'No two events are alike, and neither should their menus be. Our culinary consultants work closely with you to design a bespoke menu that reflects your preferences, cultural traditions, dietary requirements, and budget — right down to the last garnish.',
  },
];

const processSteps = [
  { step: '01', title: 'Consultation', desc: 'Share your vision, guest count, and preferences during a personalised consultation.' },
  { step: '02', title: 'Menu Curation', desc: 'Our chefs design a custom menu with tasting sessions to refine every selection.' },
  { step: '03', title: 'Planning & Logistics', desc: 'We handle all logistics — from kitchen setup to serving staff coordination.' },
  { step: '04', title: 'Flawless Execution', desc: 'On the day, our team delivers impeccable service from the first course to the last.' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-deep-green overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs uppercase tracking-[6px] font-medium mb-4">What We Offer</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight mb-6">
              Services Designed<br /><span className="text-muted-gold-light">for Every Occasion</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              From grandiose weddings to intimate soirées, we bring the same passion, precision, and culinary artistry to every event.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Our Expertise" subtitle="Catering Services">
              Comprehensive catering solutions crafted to perfection for every type of event.
            </SectionHeading>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="How We Work" subtitle="Our Process">
              A seamless journey from your first enquiry to the last satisfied guest.
            </SectionHeading>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {processSteps.map((item, i) => (
              <AnimatedSection key={item.step} delay={i * 0.1}>
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 group">
                  <div className="shrink-0">
                    <div className="w-14 h-14 rounded-2xl bg-deep-green text-white flex items-center justify-center font-bold font-[family-name:var(--font-heading)] text-lg group-hover:bg-muted-gold transition-colors duration-300 shadow-lg">
                      {item.step}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-deep-green mb-2">{item.title}</h3>
                    <p className="text-sm text-charcoal-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's Make Your Event Extraordinary"
        subtitle="Share your vision with us, and we'll bring it to life with flavour, elegance, and precision."
        buttonText="Request a Quote"
      />
    </>
  );
}
