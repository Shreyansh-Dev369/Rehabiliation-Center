'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeIn } from '@/components/ui/pulse-section';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

// Short tab labels derived from persona titles — "The spouse who has tried everything" → "The spouse"
function shortLabel(title: string): string {
 const match = title.match(/^(The \w+(?: \w+)?)/);
 return match ? match[1]: title;
}

export function ServiceWhoFor({ service }: Props) {
 const { heading, personas } = service.whoFor;
 const [active, setActive] = useState(0);
 const current = personas[active];

 return (
 <section className="bg-white py-24 md:py-32 border-b border-border-light">
 <div className="max-w-container mx-auto px-5 md:px-6">
 {/* Intro */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 md:mb-16">
 <div className="lg:col-span-4">
 <FadeIn>
 <div className="font-mono text-[11px] uppercase tracking-widest text-teal mb-4">
 03 — Who this program is for
 </div>
 <h2 className="font-display text-[36px] md:text-[44px] leading-[1.1] text-ink">
 {heading}
 </h2>
 </FadeIn>
 </div>
 <div className="lg:col-span-8 lg:pt-6">
 <FadeIn delay={0.08}>
 <p className="text-[17px] md:text-[18px] leading-[1.7] text-body max-w-2xl">
 Families arriving at SimranShri rarely look the same. Click a profile below —
 chances are you&rsquo;ll see yourself in one of them.
 </p>
 </FadeIn>
 </div>
 </div>

 {/* Persona tab switcher */}
 <FadeIn>
 <div className="flex flex-wrap gap-2 md:gap-3 mb-10 md:mb-12">
 {personas.map((p, i) => {
 const isActive = i === active;
 return (
 <button
 key={p.title}
 type="button"
 onClick={() => setActive(i)}
 aria-pressed={isActive}
 className={`px-5 md:px-6 py-2.5 md:py-3 rounded-full text-sm md:text-[15px] font-medium transition-all ${
 isActive
 ? 'bg-teal text-white shadow-[0_4px_14px_rgba(200, 78, 133,0.25)]': 'bg-snow text-body border border-border-light hover:border-teal hover:text-teal'
 }`}
 >
 <span className="font-mono text-[10px] uppercase tracking-wider opacity-70 mr-2">
 0{i + 1}
 </span>
 {shortLabel(p.title)}
 </button>
 );
 })}
 </div>
 </FadeIn>

 {/* Active persona panel */}
 <div className="relative rounded-card bg-snow border border-border-light p-8 md:p-12 lg:p-16 min-h-[280px] md:min-h-[320px]">
 <AnimatePresence mode="wait">
 <motion.article
 key={active}
 initial={{ opacity: 0, y: 16 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.4, ease: 'easeOut' }}
 className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
 >
 {/* Left: big persona number + title */}
 <div className="lg:col-span-5">
 <div className="font-display text-[64px] md:text-[88px] leading-none text-teal/20 mb-4">
 0{active + 1}
 </div>
 <h3 className="font-display text-[28px] md:text-[34px] leading-[1.1] text-ink max-w-md">
 {current.title}
 </h3>
 </div>

 {/* Right: body paragraph */}
 <div className="lg:col-span-7 lg:pt-5">
 <p className="text-[17px] md:text-[19px] leading-[1.7] text-body max-w-prose">
 {current.body}
 </p>
 </div>
 </motion.article>
 </AnimatePresence>
 </div>
 </div>
 </section>
 );
}
