'use client';

import { LucideIcon } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index?: number;
}

export default function ServiceCard({ icon: Icon, title, description, index = 0 }: ServiceCardProps) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <div className="group glass-card rounded-2xl p-8 hover:shadow-[var(--shadow-card-hover)] transition-all duration-500 hover:-translate-y-1 h-full">
        <div className="w-14 h-14 rounded-xl bg-deep-green/5 flex items-center justify-center mb-6 group-hover:bg-muted-gold/10 transition-colors duration-300">
          <Icon size={26} className="text-deep-green group-hover:text-muted-gold transition-colors duration-300" />
        </div>
        <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-deep-green mb-3">
          {title}
        </h3>
        <p className="text-charcoal-light text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </AnimatedSection>
  );
}
