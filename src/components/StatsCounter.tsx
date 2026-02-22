'use client';

import { useEffect, useRef, useState } from 'react';
import AnimatedSection from './AnimatedSection';

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

interface StatsCounterProps {
  stats: StatItem[];
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-muted-gold">
      {count}{suffix}
    </div>
  );
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <AnimatedSection key={stat.label} delay={index * 0.1} className="text-center">
          <Counter value={stat.value} suffix={stat.suffix} />
          <p className="mt-2 text-sm uppercase tracking-[2px] text-charcoal-light font-medium">
            {stat.label}
          </p>
        </AnimatedSection>
      ))}
    </div>
  );
}
