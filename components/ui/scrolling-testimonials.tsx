'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface Testimonial {
 text: string;
 name: string;
 meta: string;
 avatarBg?: string;
}

type ColumnProps = {
 className?: string;
 testimonials: Testimonial[];
 duration?: number;
};

function initialsFrom(name: string) {
 return name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase();
}

function TestimonialsColumn({ className = '', testimonials, duration = 16 }: ColumnProps) {
 return (
 <div className={className}>
 <motion.ul
 animate={{ translateY: '-50%' }}
 transition={{
 duration,
 repeat: Infinity,
 ease: 'linear',
 repeatType: 'loop',
 }}
 className="flex flex-col gap-6 pb-6 list-none m-0 p-0"
 >
 {[0, 1].map((duplicate) => (
 <React.Fragment key={duplicate}>
 {testimonials.map(({ text, name, meta, avatarBg }, i) => (
 <li
 key={`${duplicate}-${i}`}
 aria-hidden={duplicate === 1 ? 'true': 'false'}
 className="p-8 rounded-card border border-border-light bg-white max-w-xs w-full shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:shadow-[0_18px_40px_rgba(200, 78, 133,0.12)] hover:border-teal/30 transition-all cursor-default select-none"
 >
 <blockquote className="m-0 p-0">
 <p className="text-body leading-relaxed m-0 text-[15px]">{text}</p>
 <footer className="flex items-center gap-3 mt-6 pt-5 border-t border-border-light">
 <div
 className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-display text-sm font-semibold shadow-[0_4px_12px_rgba(200, 78, 133,0.25)] ${
 avatarBg ?? 'bg-gradient-to-br from-teal to-teal-dark'
 }`}
 >
 {initialsFrom(name)}
 </div>
 <div className="flex flex-col">
 <cite className="font-body font-semibold not-italic text-ink text-sm leading-5">
 {name}
 </cite>
 <span className="text-xs leading-5 text-muted mt-0.5">{meta}</span>
 </div>
 </footer>
 </blockquote>
 </li>
 ))}
 </React.Fragment>
 ))}
 </motion.ul>
 </div>
 );
}

type Props = {
 testimonials: Testimonial[];
};

export function ScrollingTestimonials({ testimonials }: Props) {
 // Split into 3 columns
 const third = Math.ceil(testimonials.length / 3);
 const col1 = testimonials.slice(0, third);
 const col2 = testimonials.slice(third, third * 2);
 const col3 = testimonials.slice(third * 2);

 return (
 <div
 className="flex justify-center gap-6 mt-4 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[720px] overflow-hidden"
 role="region"
 aria-label="Family stories"
 >
 <TestimonialsColumn testimonials={col1} duration={24} />
 <TestimonialsColumn testimonials={col2} className="hidden md:block" duration={30} />
 <TestimonialsColumn testimonials={col3} className="hidden lg:block" duration={26} />
 </div>
 );
}
