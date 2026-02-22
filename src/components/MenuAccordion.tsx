'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

interface MenuItem {
  name: string;
  description?: string;
}

interface MenuCategory {
  category: string;
  items: MenuItem[];
}

interface MenuAccordionProps {
  data: MenuCategory[];
}

export default function MenuAccordion({ data }: MenuAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {data.map((section, index) => (
        <AnimatedSection key={section.category} delay={index * 0.08}>
          <div className="glass-card rounded-2xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full flex items-center justify-between p-6 text-left group"
              aria-expanded={openIndex === index}
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-muted-gold/10 flex items-center justify-center text-muted-gold text-sm font-bold">
                  {index + 1}
                </span>
                <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-deep-green group-hover:text-muted-gold transition-colors">
                  {section.category}
                </h3>
              </div>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={20} className="text-charcoal-light" />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6">
                    <div className="border-t border-soft-border pt-4">
                      <div className="grid gap-3">
                        {section.items.map((item) => (
                          <div
                            key={item.name}
                            className="flex items-start justify-between py-2 group/item"
                          >
                            <div className="flex items-start gap-3">
                              <span className="w-1.5 h-1.5 mt-2 rounded-full bg-muted-gold shrink-0" />
                              <div>
                                <p className="font-medium text-charcoal group-hover/item:text-deep-green transition-colors">
                                  {item.name}
                                </p>
                                {item.description && (
                                  <p className="text-sm text-charcoal-light mt-0.5">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </AnimatedSection>
      ))}
    </div>
  );
}
