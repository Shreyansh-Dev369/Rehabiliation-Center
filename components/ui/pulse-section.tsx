'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BgVariant = 'white' | 'tint' | 'gradient-up' | 'gradient-down' | 'dark';

const bgMap: Record<BgVariant, string> = {
 white: 'bg-white',
 tint: 'bg-teal-muted/50',
 'gradient-up': 'bg-gradient-to-b from-white via-teal-muted/40 to-white',
 'gradient-down': 'bg-gradient-to-b from-teal-muted/40 via-white to-white',
 dark: 'bg-gradient-to-br from-teal-band via-teal-dark to-teal text-white',
};

type PulseSectionProps = {
 variant?: BgVariant;
 className?: string;
 id?: string;
 children: ReactNode;
};

export function PulseSection({ variant = 'white', className = '', id, children }: PulseSectionProps) {
 return (
 <section id={id} className={cn('relative overflow-hidden py-20 md:py-28', bgMap[variant], className)}>
 <div className="max-w-container mx-auto px-5 md:px-6">{children}</div>
 </section>
 );
}

type FadeInProps = HTMLMotionProps<'div'> & {
 delay?: number;
 children: ReactNode;
};

export function FadeIn({ delay = 0, children, className,...rest }: FadeInProps) {
 return (
 <motion.div
 initial={{ opacity: 0, y: 20 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true, margin: '-80px' }}
 transition={{ duration: 0.7, delay, ease: 'easeOut' }}
 className={className}
 {...rest}
 >
 {children}
 </motion.div>
 );
}

type PillTagProps = {
 children: ReactNode;
 light?: boolean;
 className?: string;
};

export function PillTag({ children, light = false, className = '' }: PillTagProps) {
 return (
 <span
 className={cn(
 'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-widest',
 light
 ? 'border border-white/25 bg-white/10 text-white backdrop-blur-sm': 'border border-border-standard bg-white text-body shadow-[0_2px_8px_rgba(0,0,0,0.04)]',
 className,
 )}
 >
 <span className={cn('w-1.5 h-1.5 rounded-full', light ? 'bg-teal-sage': 'bg-teal')} />
 {children}
 </span>
 );
}
