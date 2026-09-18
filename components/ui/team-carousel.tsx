'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type TeamMember = {
 name: string;
 role: string;
 body: string;
 portrait: string;
 availability: string;
};

type Props = {
 members: TeamMember[];
};

// Extract first name for the ghosted background (truncate title prefix)
function firstNameAndLast(name: string) {
 return name.replace(/^(Dr|Ms|Mr|Mrs)\.\s*/, '');
}

export function TeamCarousel({ members }: Props) {
 const [index, setIndex] = useState(0);
 const active = members[index];

 const go = (dir: 1 | -1) => {
 setIndex((i) => (i + dir + members.length) % members.length);
 };

 const ghostName = firstNameAndLast(active.name).toUpperCase();

 return (
 <div className="relative">
 {/* Ghosted massive background name */}
 <div
 aria-hidden
 className="absolute inset-x-0 top-8 md:top-12 pointer-events-none overflow-hidden"
 >
 <AnimatePresence mode="wait">
 <motion.div
 key={ghostName}
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -20 }}
 transition={{ duration: 0.45, ease: 'easeOut' }}
 className="font-display text-ink/[0.07] leading-[0.85] whitespace-nowrap text-center text-[96px] md:text-[180px] lg:text-[240px] xl:text-[280px] tracking-[-0.04em] select-none"
 >
 {ghostName}
 </motion.div>
 </AnimatePresence>
 </div>

 {/* Featured portrait */}
 <div className="relative z-10 flex flex-col items-center pt-16 md:pt-24">
 <div className="relative w-[280px] md:w-[360px] lg:w-[420px]">
 <div className="relative aspect-[3/4] rounded-card overflow-hidden">
 <AnimatePresence mode="wait">
 <motion.div
 key={active.portrait}
 initial={{ opacity: 0, scale: 1.04 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.98 }}
 transition={{ duration: 0.45, ease: 'easeOut' }}
 className="absolute inset-0"
 >
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={active.portrait}
 alt={active.name}
 className="w-full h-full object-contain object-bottom grayscale"
 />
 </motion.div>
 </AnimatePresence>
 </div>

 {/* Glass info card — overlapping the bottom of the portrait */}
 <AnimatePresence mode="wait">
 <motion.div
 key={active.name}
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: 10 }}
 transition={{ duration: 0.45, ease: 'easeOut' }}
 className="absolute left-1/2 -translate-x-1/2 -bottom-16 md:-bottom-20 w-[92vw] max-w-md"
 >
 <div className="rounded-card bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_20px_60px_-15px_rgba(17,17,17,0.15)] p-6 md:p-7">
 <div className="flex items-center gap-4 mb-4">
 <div className="w-12 h-12 shrink-0 rounded-full overflow-hidden bg-gradient-to-br from-teal to-teal-dark">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={active.portrait}
 alt=""
 className="w-full h-full object-cover object-top grayscale"
 />
 </div>
 <div className="min-w-0">
 <div className="font-display text-lg md:text-xl text-ink leading-tight">
 {active.name}
 </div>
 <div className="text-xs font-medium text-teal uppercase tracking-widest mt-0.5">
 {active.role}
 </div>
 </div>
 </div>
 <p className="text-sm text-body leading-relaxed">{active.body}</p>
 </div>
 </motion.div>
 </AnimatePresence>
 </div>
 </div>

 {/* Thumbnail strip + arrow navigation */}
 <div className="relative z-0 mt-36 md:mt-44 flex items-center justify-center gap-3 md:gap-5">
 {/* Prev arrow */}
 <button
 type="button"
 onClick={() => go(-1)}
 aria-label="Previous team member"
 className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white border border-border-light text-ink hover:border-teal hover:text-teal shadow-[0_2px_10px_rgba(17,17,17,0.06)] flex items-center justify-center transition-all"
 >
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path
 d="M11 8H5M5 8L8 5M5 8L8 11"
 stroke="currentColor"
 strokeWidth="1.8"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </button>

 {/* Thumbnail avatars */}
 <div className="flex items-center gap-3 md:gap-4">
 {members.map((m, i) => {
 const isActive = i === index;
 return (
 <button
 key={m.name}
 type="button"
 onClick={() => setIndex(i)}
 aria-label={`Show ${m.name}`}
 aria-pressed={isActive}
 className={`relative rounded-full overflow-hidden transition-all duration-300 ${
 isActive
 ? 'w-14 h-14 md:w-16 md:h-16 ring-2 ring-teal ring-offset-2 ring-offset-white': 'w-11 h-11 md:w-12 md:h-12 grayscale opacity-60 hover:opacity-100 hover:grayscale-0'
 }`}
 >
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={m.portrait}
 alt={m.name}
 className="w-full h-full object-cover object-top grayscale"
 />
 </button>
 );
 })}
 </div>

 {/* Next arrow */}
 <button
 type="button"
 onClick={() => go(1)}
 aria-label="Next team member"
 className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white border border-border-light text-ink hover:border-teal hover:text-teal shadow-[0_2px_10px_rgba(17,17,17,0.06)] flex items-center justify-center transition-all"
 >
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.8"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </button>
 </div>
 </div>
 );
}
