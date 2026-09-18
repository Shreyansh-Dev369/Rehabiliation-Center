'use client';

import { motion } from 'framer-motion';
import type { ServicePage } from '@/lib/services/types';

type Props = {
 service: ServicePage;
};

export function ServiceAtAGlance({ service }: Props) {
 // Triple the list for a seamless marquee loop
 const items = [...service.atAGlance,...service.atAGlance,...service.atAGlance];

 return (
 <section
 aria-label="At a glance — key facts"
 className="relative bg-ink text-white overflow-hidden border-y border-white/10"
 >
 {/* Edge fade masks */}
 <div
 aria-hidden
 className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 md:w-40 bg-gradient-to-r from-ink to-transparent"
 />
 <div
 aria-hidden
 className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 md:w-40 bg-gradient-to-l from-ink to-transparent"
 />

 <div className="flex overflow-hidden py-8 md:py-10">
 <motion.div
 className="flex shrink-0 items-center gap-10 md:gap-14 whitespace-nowrap"
 animate={{ x: ['0%', '-33.333%'] }}
 transition={{
 duration: 36,
 repeat: Infinity,
 ease: 'linear',
 repeatType: 'loop',
 }}
 >
 {items.map((fact, i) => (
 <div key={i} className="flex items-center gap-10 md:gap-14">
 <div className="flex items-baseline gap-3">
 <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">
 {fact.label}
 </span>
 <span className="font-display text-[22px] md:text-[28px] leading-none text-white">
 {fact.value}
 </span>
 </div>
 <span aria-hidden className="text-teal-sage text-xl">
 ●
 </span>
 </div>
 ))}
 </motion.div>
 </div>
 </section>
 );
}
