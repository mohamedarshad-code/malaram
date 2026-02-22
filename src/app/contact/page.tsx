'use client';

import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    lines: ['10/14, General Collins Rd', 'Periyamedu, Choolai', 'Chennai, Tamil Nadu 600112'],
  },
  {
    icon: Phone,
    title: 'Call Us',
    lines: ['+91 979 110 2525'],
    href: 'tel:+919791102525',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['malaramcaterers@gmail.com'],
    href: 'mailto:malaramcaterers@gmail.com',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    lines: ['Monday – Sunday', '8:00 AM – 10:00 PM'],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-deep-green overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <p className="text-muted-gold-light text-xs uppercase tracking-[6px] font-medium mb-4">Get in Touch</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight mb-6">
              Let&apos;s Plan Your<br /><span className="text-muted-gold-light">Perfect Event</span>
            </h1>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Share your vision with us. Our team is ready to craft a tailored culinary experience that exceeds your expectations.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <AnimatedSection>
                <SectionHeading title="Contact Details" subtitle="Reach Us" center={false} />
              </AnimatedSection>

              {contactInfo.map((info, i) => (
                <AnimatedSection key={info.title} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-deep-green/5 flex items-center justify-center shrink-0">
                      <info.icon size={20} className="text-deep-green" />
                    </div>
                    <div>
                      <h3 className="font-bold text-deep-green font-[family-name:var(--font-heading)] mb-1">
                        {info.title}
                      </h3>
                      {info.lines.map((line) => (
                        info.href ? (
                          <a key={line} href={info.href} className="block text-sm text-charcoal-light hover:text-muted-gold transition-colors">
                            {line}
                          </a>
                        ) : (
                          <p key={line} className="text-sm text-charcoal-light">{line}</p>
                        )
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}

              {/* Social Links */}
              <AnimatedSection delay={0.4}>
                <div className="pt-4">
                  <p className="text-xs uppercase tracking-[2px] text-muted-gold font-semibold mb-4">Follow Us</p>
                  <div className="flex gap-3">
                    {['Instagram', 'Facebook', 'YouTube'].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="px-4 py-2 rounded-full border border-soft-border text-sm text-charcoal-light hover:border-muted-gold hover:text-muted-gold transition-all"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="right">
                <ContactForm />
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-cream">
        <AnimatedSection>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <SectionHeading title="Find Us" subtitle="Our Location" />
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.2!2d80.27!3d13.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDA0JzQ4LjAiTiA4MMKwMTYnMTIuMCJF!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Malaram's Caterers location on Google Maps"
            className="w-full"
          />
        </AnimatedSection>
      </section>
    </>
  );
}
