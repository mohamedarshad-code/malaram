import Link from 'next/link';
import AnimatedSection from './AnimatedSection';

interface CTABannerProps {
  title: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTABanner({
  title,
  subtitle,
  buttonText = 'Get in Touch',
  buttonHref = '/contact',
}: CTABannerProps) {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-deep-green" />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.2'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white mb-4 leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <Link
            href={buttonHref}
            className="inline-flex items-center gap-2 bg-muted-gold hover:bg-muted-gold-light text-white px-8 py-4 rounded-full text-base font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            {buttonText}
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
