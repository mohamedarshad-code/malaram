import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/menu', label: 'Our Menu' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-deep-green text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold font-[family-name:var(--font-heading)] mb-2">
              Malaram&apos;s
            </h3>
            <p className="text-muted-gold text-xs uppercase tracking-[4px] mb-6">
              Caterers Since 1988
            </p>
            <p className="text-white/70 text-sm leading-relaxed">
              Crafting unforgettable culinary experiences with authentic vegetarian 
              cuisine for weddings, corporate events, and celebrations across Chennai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-muted-gold uppercase tracking-[2px] text-xs font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-muted-gold transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-muted-gold uppercase tracking-[2px] text-xs font-semibold mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={16} className="text-muted-gold mt-0.5 shrink-0" />
                <span>10/14, General Collins Rd, Periyamedu, Chennai, Tamil Nadu 600112</span>
              </li>
              <li>
                <a href="tel:+919791102525" className="flex items-center gap-3 text-sm text-white/70 hover:text-muted-gold transition-colors">
                  <Phone size={16} className="text-muted-gold shrink-0" />
                  +91 979 110 2525
                </a>
              </li>
              <li>
                <a href="mailto:malaramcaterers@gmail.com" className="flex items-center gap-3 text-sm text-white/70 hover:text-muted-gold transition-colors">
                  <Mail size={16} className="text-muted-gold shrink-0" />
                  malaramcaterers@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Clock size={16} className="text-muted-gold shrink-0" />
                Mon – Sun: 8:00 AM – 10:00 PM
              </li>
            </ul>
          </div>

          {/* Social & CTA */}
          <div>
            <h4 className="text-muted-gold uppercase tracking-[2px] text-xs font-semibold mb-6">
              Follow Us
            </h4>
            <div className="flex gap-3 mb-8">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook, href: '#', label: 'Facebook' },
                { icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-muted-gold hover:border-muted-gold transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-muted-gold hover:bg-muted-gold-light text-white px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:shadow-lg"
            >
              Book Your Event
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-xs">
            © {new Date().getFullYear()} Malaram&apos;s Caterers. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Crafted with ♥ in Chennai
          </p>
        </div>
      </div>
    </footer>
  );
}
