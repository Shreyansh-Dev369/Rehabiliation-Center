'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type IconComponent = React.ComponentType<{ size?: number; className?: string }>;

type PulseCardProps = {
 Icon?: IconComponent;
 title: string;
 body: string;
 href?: string;
 cta?: string;
 className?: string;
 iconBg?: 'muted' | 'solid';
};

export function PulseCard({
 Icon,
 title,
 body,
 href,
 cta = 'Learn more',
 className = '',
 iconBg = 'muted',
}: PulseCardProps) {
 const content = (
 <motion.div
 whileHover={{ y: -6 }}
 transition={{ duration: 0.25, ease: 'easeOut' }}
 className={cn(
 'group h-full flex flex-col rounded-card bg-white p-8 border border-border-light shadow-[0_2px_12px_rgba(17,17,17,0.03)] hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.12)] hover:border-teal/30 transition-all',
 className,
 )}
 >
 {Icon && (
 <div
 className={cn(
 'w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors',
 iconBg === 'muted'
 ? 'bg-teal-muted text-ink group-hover:bg-teal group-hover:text-white': 'bg-gradient-to-br from-teal to-teal-dark text-white',
 )}
 >
 <Icon size={32} />
 </div>
 )}
 <h3 className="font-display text-2xl text-ink mb-3">{title}</h3>
 <p className="text-body leading-relaxed text-[15px] flex-1">{body}</p>
 {href && (
 <div className="mt-6 flex items-center gap-2 text-teal text-sm font-medium">
 {cta}
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.6"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </div>
 )}
 </motion.div>
 );

 if (href) {
 return (
 <Link href={href} className="block h-full">
 {content}
 </Link>
 );
 }
 return content;
}
