'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NavigationItem {
 label: string;
 hasDropdown?: boolean;
 href?: string;
 onClick?: () => void;
}

interface ProgramCard {
 image: string;
 category: string;
 title: string;
 href?: string;
 onClick?: () => void;
}

interface PulseFitHeroProps {
 logo?: string;
 navigation?: NavigationItem[];
 ctaButton?: {
 label: string;
 href?: string;
 onClick?: () => void;
 };
 title: string;
 subtitle: string;
 primaryAction?: {
 label: string;
 href?: string;
 onClick?: () => void;
 };
 secondaryAction?: {
 label: string;
 href?: string;
 onClick?: () => void;
 };
 disclaimer?: string;
 socialProof?: {
 avatars: string[];
 text: string;
 };
 programs?: ProgramCard[];
 className?: string;
 children?: React.ReactNode;
 hideHeader?: boolean;
}

export function PulseFitHero({
 logo = 'SimranShri',
 navigation,
 ctaButton,
 title,
 subtitle,
 primaryAction,
 secondaryAction,
 disclaimer,
 socialProof,
 programs = [],
 className,
 children,
 hideHeader = false,
}: PulseFitHeroProps) {
 const visibleSecondaryAction = secondaryAction?.href?.startsWith('https://wa.me/')
 ? undefined
 : secondaryAction;

 return (
 <section
 className={cn(
 'relative w-full min-h-screen flex flex-col overflow-hidden bg-gradient-to-b from-teal-muted via-[#F5FAF8] to-white font-body',
 className,
 )}
 aria-label="Hero section"
 >
 {/* Header */}
 {!hideHeader && (
 <motion.header
 initial={{ opacity: 0, y: -20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.6 }}
 className="relative z-20 flex flex-row justify-between items-center px-5 md:px-8 lg:px-16 py-6 md:py-8"
 >
 <div className="font-body font-bold text-2xl text-ink">{logo}</div>

 {navigation && navigation.length > 0 && (
 <nav className="hidden lg:flex flex-row items-center gap-8" aria-label="Main navigation">
 {navigation.map((item, index) => {
 const content = (
 <span className="flex items-center gap-1 text-base text-body hover:opacity-70 transition-opacity">
 {item.label}
 {item.hasDropdown && (
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path
 d="M4 6L8 10L12 6"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 )}
 </span>
 );
 return item.href ? (
 <a key={index} href={item.href}>
 {content}
 </a>
 ): (
 <button key={index} type="button" onClick={item.onClick}>
 {content}
 </button>
 );
 })}
 </nav>
 )}

 {ctaButton &&
 (ctaButton.href ? (
 <a
 href={ctaButton.href}
 className="px-6 py-3 rounded-full bg-white border border-border-standard text-ink text-base font-medium shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:scale-105 transition-all"
 >
 {ctaButton.label}
 </a>
 ): (
 <button
 type="button"
 onClick={ctaButton.onClick}
 className="px-6 py-3 rounded-full bg-white border border-border-standard text-ink text-base font-medium shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:scale-105 transition-all"
 >
 {ctaButton.label}
 </button>
 ))}
 </motion.header>
 )}

 {/* Main content */}
 {children ? (
 <div className="relative z-10 flex-1 flex items-center justify-center w-full">{children}</div>
 ): (
 <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-12 md:py-16">
 <motion.div
 initial={{ opacity: 0, y: 30 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.8, delay: 0.2 }}
 className="flex flex-col items-center text-center max-w-4xl gap-8"
 >
 <h1 className="font-display text-ink text-[clamp(32px,6vw,72px)] leading-[1.05] tracking-[-0.02em]">
 {title}
 </h1>

 <p className="font-body text-body text-[clamp(16px,2vw,20px)] leading-relaxed max-w-[600px]">
 {subtitle}
 </p>

 {(primaryAction || visibleSecondaryAction) && (
 <motion.div
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 transition={{ duration: 0.6, delay: 0.4 }}
 className="flex flex-col sm:flex-row items-center gap-4"
 >
 {primaryAction &&
 (primaryAction.href ? (
 <a
 href={primaryAction.href}
 className="flex items-center gap-2 px-6 md:px-8 py-3.5 md:py-4 rounded-full bg-teal text-white text-base md:text-lg font-medium shadow-[0_4px_16px_rgba(200, 78, 133,0.25)] hover:scale-105 transition-all"
 >
 {primaryAction.label}
 <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
 <path
 d="M7 10H13M13 10L10 7M13 10L10 13"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </a>
 ): (
 <button
 type="button"
 onClick={primaryAction.onClick}
 className="flex items-center gap-2 px-6 md:px-8 py-3.5 md:py-4 rounded-full bg-teal text-white text-base md:text-lg font-medium shadow-[0_4px_16px_rgba(200, 78, 133,0.25)] hover:scale-105 transition-all"
 >
 {primaryAction.label}
 </button>
 ))}

 {visibleSecondaryAction &&
 (visibleSecondaryAction.href ? (
 <a
 href={visibleSecondaryAction.href}
 className="px-6 md:px-8 py-3.5 md:py-4 rounded-full border border-border-cool text-ink text-base md:text-lg font-medium hover:scale-105 transition-all"
 >
 {visibleSecondaryAction.label}
 </a>
): (
 <button
 type="button"
 onClick={visibleSecondaryAction.onClick}
 className="px-6 md:px-8 py-3.5 md:py-4 rounded-full border border-border-cool text-ink text-base md:text-lg font-medium hover:scale-105 transition-all"
 >
 {visibleSecondaryAction.label}
 </button>
 ))}
 </motion.div>
 )}

 {disclaimer && (
 <motion.p
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 transition={{ duration: 0.6, delay: 0.6 }}
 className="text-[13px] italic text-muted"
 >
 {disclaimer}
 </motion.p>
 )}

 {socialProof && (
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.6, delay: 0.7 }}
 className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left"
 >
 <div className="flex -space-x-2" aria-hidden>
 {[
 'linear-gradient(135deg, #c84e85 0%, #fe8fba 100%)',
 'linear-gradient(135deg, #8a2f5b 0%, #e06aa0 100%)',
 'linear-gradient(135deg, #fe8fba 0%, #fde4ee 100%)',
 'linear-gradient(135deg, #a01f4d 0%, #e06aa0 100%)',
 ].map((gradient, index) => (
 <span
 key={index}
 className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]"
 style={{ backgroundImage: gradient }}
 />
 ))}
 </div>
 <span className="text-sm font-medium text-body leading-snug max-w-[260px] sm:max-w-none">
 {socialProof.text}
 </span>
 </motion.div>
 )}
 </motion.div>
 </div>
 )}

 {/* Program cards — native scroll on mobile, animated marquee on md+ */}
 {programs.length > 0 && (
 <motion.div
 initial={{ opacity: 0, y: 100 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 1, delay: 0.8 }}
 className="relative z-10 w-full py-10 md:py-14"
 >
 {/* Mobile: scrollable row, no edge fades, no marquee */}
 <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 pb-2 scrollbar-hide [scroll-padding-left:1.25rem]">
 {programs.map((program, index) => {
 const card = (
 <div className="group/card flex-shrink-0 relative overflow-hidden rounded-card w-[180px] h-[240px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] snap-start">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={program.image}
 alt={program.title}
 className="absolute inset-0 w-full h-full object-cover grayscale transition-[filter,transform] duration-500 group-hover/card:grayscale-0 group-focus-within/card:grayscale-0 group-active/card:grayscale-0 group-hover/card:scale-[1.03]"
 />
 <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
 <div className="relative z-10 flex flex-col justify-end h-full p-4">
 <span className="font-mono text-[10px] uppercase tracking-widest text-white/80 mb-1.5">
 {program.category}
 </span>
 <h3 className="font-display text-base text-white leading-tight mb-2">
 {program.title}
 </h3>
 <div className="flex items-center gap-1.5 text-white/90 text-xs">
 Learn more
 <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </div>
 </div>
 );
 return program.href ? (
 <a key={index} href={program.href} className="block" onClick={program.onClick}>{card}</a>
 ): (
 <button key={index} type="button" onClick={program.onClick} className="block">{card}</button>
 );
 })}
 </div>

 {/* Desktop: original animated marquee */}
 <div className="hidden md:block overflow-hidden relative">
 <div className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none w-[150px] bg-gradient-to-r from-white to-transparent" />
 <div className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none w-[150px] bg-gradient-to-l from-white to-transparent" />

 <motion.div
 className="flex items-center gap-6 pl-6"
 animate={{ x: [0, -((programs.length * 380) / 2)] }}
 transition={{
 x: {
 repeat: Infinity,
 repeatType: 'loop',
 duration: programs.length * 4,
 ease: 'linear',
 },
 }}
 >
 {[...programs,...programs].map((program, index) => {
 const card = (
 <div className="group/card flex-shrink-0 relative overflow-hidden rounded-card w-[356px] h-[480px] shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={program.image}
 alt={program.title}
 className="absolute inset-0 w-full h-full object-cover grayscale transition-[filter,transform] duration-500 group-hover/card:grayscale-0 group-focus-within/card:grayscale-0 group-active/card:grayscale-0 group-hover/card:scale-[1.03]"
 />
 <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
 <div className="relative z-10 flex flex-col justify-end h-full p-6">
 <span className="font-mono text-[11px] uppercase tracking-widest text-white/80 mb-2">
 {program.category}
 </span>
 <h3 className="font-display text-2xl text-white leading-tight mb-3">
 {program.title}
 </h3>
 <div className="flex items-center gap-2 text-white/90 text-sm">
 Learn more
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
 <path d="M5 8H11M11 8L8 5M11 8L8 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
 </svg>
 </div>
 </div>
 </div>
 );
 return (
 <motion.div
 key={index}
 whileHover={{ scale: 1.04, y: -8 }}
 transition={{ duration: 0.3 }}
 onClick={program.onClick}
 className="cursor-pointer"
 >
 {program.href ? (
 <a href={program.href} className="block">{card}</a>
 ): (
 card
 )}
 </motion.div>
 );
 })}
 </motion.div>
 </div>
 </motion.div>
 )}
 </section>
 );
}
