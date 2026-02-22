'use client';

import Image from 'next/image';
import { Heart, Award, Shield, BadgeCheck, ChefHat, Star, Users } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import CTABanner from '@/components/CTABanner';

const values = [
  { icon: Heart, title: 'Passion', desc: 'Every dish is prepared with love and an unwavering commitment to perfection.' },
  { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards, from ingredient selection to final presentation.' },
  { icon: Shield, title: 'Trust', desc: 'Three decades of reliability, transparency, and delivering on every promise.' },
  { icon: BadgeCheck, title: 'Authenticity', desc: 'Staying true to traditional recipes while embracing contemporary culinary innovation.' },
];

const reasons = [
  { title: '35+ Years of Experience', desc: 'A legacy of trust, built one celebration at a time.' },
  { title: 'Expert Culinary Team', desc: 'Skilled chefs trained in Indian and international vegetarian cuisines.' },
  { title: 'Customisable Menus', desc: 'Every event is unique — our menus are tailored to your preferences and dietary needs.' },
  { title: 'Flawless Execution', desc: 'Punctuality, professionalism, and seamless service from start to finish.' },
  { title: 'Hygiene & Quality', desc: 'FSSAI-compliant kitchen with strict quality controls at every stage.' },
  { title: 'End-to-End Service', desc: 'From menu planning to setup, serving, and breakdown — we handle everything.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-deep-green overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs uppercase tracking-[6px] font-medium mb-4">Our Story</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight mb-6">
              A Heritage of<br /><span className="text-muted-gold-light">Culinary Excellence</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              For over three decades, we have been weaving flavour, tradition, and elegance into every celebration we touch.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <Image
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=700&fit=crop"
                  alt="Our culinary heritage"
                  width={600}
                  height={700}
                  className="rounded-2xl object-cover w-full"
                  priority
                />
                <div className="absolute top-6 left-6 glass-card rounded-xl px-4 py-3">
                  <p className="text-deep-green font-bold font-[family-name:var(--font-heading)] text-lg">Est. 1988</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <p className="text-xs uppercase tracking-[4px] text-muted-gold font-semibold mb-3">The Beginning</p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-deep-green mb-6">
                From Family Kitchen to Chennai&apos;s Finest
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  What started in 1988 as a humble family endeavour driven by a passion for authentic vegetarian cuisine has blossomed into one of Chennai&apos;s most revered catering establishments.
                </p>
                <p>
                  Our founder believed that food is the heart of every celebration — a philosophy that continues to guide everything we do. Over the years, we have had the privilege of being part of thousands of weddings, corporate gatherings, and milestone celebrations across the city.
                </p>
                <p>
                  Today, Malaram&apos;s stands as a symbol of culinary trust, where every dish tells a story of tradition, innovation, and unwavering dedication to quality.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Our Values" subtitle="What Drives Us">
              These core principles guide every decision, every dish, and every interaction.
            </SectionHeading>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <AnimatedSection key={v.title} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-deep-green/5 flex items-center justify-center mx-auto mb-5">
                    <v.icon size={28} className="text-deep-green" />
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-deep-green mb-2">{v.title}</h3>
                  <p className="text-sm text-charcoal-light leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeading title="Why Choose Malaram's" subtitle="The Difference">
              When you choose us, you&apos;re choosing a partner committed to making your event truly extraordinary.
            </SectionHeading>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reasons.map((r, i) => (
              <AnimatedSection key={r.title} delay={i * 0.08}>
                <div className="glass-card rounded-2xl p-6 h-full hover:shadow-[var(--shadow-card-hover)] transition-all duration-500">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-muted-gold/10 flex items-center justify-center shrink-0 mt-1">
                      <Star size={14} className="text-muted-gold" />
                    </div>
                    <div>
                      <h3 className="font-bold text-deep-green mb-1">{r.title}</h3>
                      <p className="text-sm text-charcoal-light leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Chef / Team Highlight */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <p className="text-xs uppercase tracking-[4px] text-muted-gold font-semibold mb-3">Our Experts</p>
              <h2 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-heading)] text-deep-green mb-6">
                Guided by Master Craftsmen
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>
                  Our culinary team is a harmonious blend of seasoned veterans and innovative young talent. Led by chefs with decades of experience in both Indian and international vegetarian cuisines, every member shares a singular vision — to redefine what vegetarian catering can be.
                </p>
                <p>
                  From selecting the freshest ingredients at dawn to orchestrating a seamless service for thousands, our team operates with military precision and artistic flair. The result? An experience that leaves your guests talking about the food long after the event is over.
                </p>
              </div>
              <div className="flex items-center gap-6 mt-8">
                <div className="flex items-center gap-3">
                  <ChefHat size={20} className="text-muted-gold" />
                  <span className="text-sm font-medium text-charcoal">25+ Expert Chefs</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users size={20} className="text-muted-gold" />
                  <span className="text-sm font-medium text-charcoal">200+ Trained Staff</span>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right">
              <Image
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=500&fit=crop"
                alt="Our expert culinary team"
                width={600}
                height={500}
                className="rounded-2xl object-cover w-full"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's Create Something Beautiful Together"
        subtitle="Join thousands of families who have trusted us with their most cherished celebrations."
        buttonText="Plan Your Event"
      />
    </>
  );
}
