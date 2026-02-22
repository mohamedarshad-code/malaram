import { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  light?: boolean;
  center?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  children,
  light = false,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {subtitle && (
        <p className={`text-xs uppercase tracking-[4px] font-semibold mb-3 ${
          light ? 'text-muted-gold-light' : 'text-muted-gold'
        }`}>
          {subtitle}
        </p>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] leading-tight ${
          light ? 'text-white' : 'text-deep-green'
        }`}
      >
        {title}
      </h2>
      <div className={`mt-4 mx-auto w-16 h-1 rounded-full ${center ? '' : 'mx-0'} ${
        light ? 'bg-muted-gold-light' : 'bg-muted-gold'
      }`} />
      {children && (
        <p className={`mt-6 max-w-2xl text-base leading-relaxed ${center ? 'mx-auto' : ''} ${
          light ? 'text-white/70' : 'text-charcoal-light'
        }`}>
          {children}
        </p>
      )}
    </div>
  );
}
