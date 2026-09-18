'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TeamMember } from './team-carousel';

type Props = {
 members: TeamMember[];
};

export function TeamGrid({ members }: Props) {
 const [active, setActive] = useState<TeamMember | null>(null);

 // Close modal on Escape.
 useEffect(() => {
 function onKey(e: KeyboardEvent) {
 if (e.key === 'Escape') setActive(null);
 }
 if (active) {
 window.addEventListener('keydown', onKey);
 document.body.style.overflow = 'hidden';
 }
 return () => {
 window.removeEventListener('keydown', onKey);
 document.body.style.overflow = '';
 };
 }, [active]);

 return (
 <>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
 {members.map((m, i) => (
 <motion.article
 key={m.name}
 initial={{ opacity: 0, y: 16 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: '-80px' }}
 transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.05 }}
 className="group relative"
 >
 <button
 type="button"
 onClick={() => setActive(m)}
 aria-label={`View details for ${m.name}`}
 className="block w-full text-left"
 >
 {/* Portrait panel */}
 <div className="relative aspect-[4/5] rounded-card overflow-hidden bg-snow">
 {m.portrait ? (
 /* eslint-disable-next-line @next/next/no-img-element */
 <img
 src={m.portrait}
 alt={m.name}
 className="absolute inset-0 w-full h-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
 />
 ): (
 <div className="absolute inset-0 flex items-center justify-center bg-teal-muted text-teal">
 <span className="font-display text-5xl">
 {m.name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('')}
 </span>
 </div>
 )}
 </div>

 {/* Floating name chip */}
 <div className="absolute left-4 right-4 bottom-4 pointer-events-none">
 <div className="flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur-md border border-border-light shadow-[0_8px_24px_-10px_rgba(17,17,17,0.18)] pl-4 pr-2 py-2.5">
 <div className="min-w-0 flex-1">
 <div className="font-display text-[15px] md:text-base text-ink leading-tight truncate">
 {m.name}
 </div>
 <div className="text-[10px] font-medium text-teal uppercase tracking-widest mt-0.5 truncate">
 {m.role}
 </div>
 </div>
 <span
 aria-hidden
 className="w-9 h-9 shrink-0 rounded-xl bg-ink text-white flex items-center justify-center overflow-hidden transition-colors group-hover:bg-teal"
 >
 <ArrowUpRight />
 </span>
 </div>
 </div>
 </button>
 </motion.article>
 ))}
 </div>

 {/* Detail modal */}
 <AnimatePresence>
 {active && (
 <motion.div
 key="backdrop"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.2 }}
 onClick={() => setActive(null)}
 className="fixed inset-0 z-[80] bg-ink/60 backdrop-blur-sm flex items-start justify-center overflow-y-auto overscroll-contain p-4 md:items-center md:p-8"
 >
 <button
 type="button"
 onClick={() => setActive(null)}
 aria-label="Close details"
 className="fixed top-3 right-3 z-[90] w-11 h-11 rounded-full bg-white border border-border-light text-ink shadow-[0_8px_24px_-12px_rgba(17,17,17,0.35)] hover:text-teal hover:border-teal transition-colors flex items-center justify-center md:top-6 md:right-6"
 >
 <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
 <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
 </svg>
 </button>

 <motion.div
 key="dialog"
 initial={{ opacity: 0, y: 20, scale: 0.98 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 exit={{ opacity: 0, y: 10, scale: 0.98 }}
 transition={{ duration: 0.3, ease: 'easeOut' }}
 onClick={(e) => e.stopPropagation()}
 role="dialog"
 aria-modal="true"
 aria-label={`${active.name} \u2014 details`}
 className="relative my-auto w-[calc(100vw_-_32px)] max-w-3xl max-h-[calc(100dvh_-_32px)] rounded-card bg-white overflow-y-auto overflow-x-hidden shadow-[0_30px_80px_-20px_rgba(17,17,17,0.35)] [box-sizing:border-box]"
 >
 <div className="p-5 pt-7 sm:p-7 md:p-10 min-w-0">
 <div className="font-mono text-[10px] uppercase tracking-widest text-teal mb-3">
 Clinical Team
 </div>
 <h3 className="font-display text-[26px] md:text-[36px] leading-[1.1] text-ink mb-2 [overflow-wrap:anywhere]">
 {active.name}
 </h3>
 <div className="text-sm font-medium text-body mb-6 break-words">{active.role}</div>

 <p className="text-[15px] leading-[1.7] text-body mb-7 break-words">{active.body}</p>

 <div className="rounded-2xl bg-snow border border-border-light p-5">
 <div className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">
 Availability
 </div>
 <div className="font-display text-lg text-ink break-words">{active.availability}</div>
 </div>
 </div>
 </motion.div>
 </motion.div>
 )}
 </AnimatePresence>
 </>
 );
}

function ArrowUpRight() {
 return (
 <motion.svg
 width="16"
 height="16"
 viewBox="0 0 24 24"
 fill="none"
 aria-hidden
 initial={false}
 animate={{ x: 0, y: 0 }}
 whileHover={{ x: 2, y: -2 }}
 className="transition-transform duration-300 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
 >
 <path
 d="M7 17L17 7M17 7H9M17 7V15"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </motion.svg>
 );
}
