'use client';

import { useState } from 'react';

type Props = {
 questions: { q: string; a: string }[];
};

export function FAQ({ questions }: Props) {
 const [openIndex, setOpenIndex] = useState<number | null>(0);

 return (
 <ul className="flex flex-col divide-y divide-border-light border-t border-b border-border-light">
 {questions.map((item, i) => {
 const isOpen = openIndex === i;
 const number = String(i + 1).padStart(2, '0');
 return (
 <li key={i} className="relative">
 {/* Sliding teal accent bar — visible only when open */}
 <span
 aria-hidden
 className={`absolute left-0 top-0 bottom-0 w-1 origin-top bg-teal transition-all duration-300 ${
 isOpen ? 'opacity-100 scale-y-100': 'opacity-0 scale-y-0'
 }`}
 />
 <button
 type="button"
 className="w-full flex items-start gap-6 md:gap-10 py-7 md:py-9 pl-4 md:pl-6 pr-4 text-left group"
 onClick={() => setOpenIndex(isOpen ? null: i)}
 aria-expanded={isOpen}
 >
 {/* Ghosted Fraunces number */}
 <span
 className={`font-display text-2xl md:text-3xl leading-none pt-1 transition-colors shrink-0 tabular-nums ${
 isOpen ? 'text-teal': 'text-muted group-hover:text-teal'
 }`}
 >
 {number}
 </span>

 {/* Question text */}
 <span className="flex-1">
 <span
 className={`block font-display text-[22px] md:text-[28px] leading-[1.2] transition-colors ${
 isOpen ? 'text-ink': 'text-ink group-hover:text-teal'
 }`}
 >
 {item.q}
 </span>

 {/* Expanding answer */}
 <div
 className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out ${
 isOpen ? 'grid-rows-[1fr] opacity-100 mt-5': 'grid-rows-[0fr] opacity-0 mt-0'
 }`}
 >
 <div className="overflow-hidden">
 <p className="text-base text-body leading-relaxed max-w-prose">{item.a}</p>
 </div>
 </div>
 </span>

 {/* Toggle indicator — simple plus/minus line */}
 <span
 aria-hidden
 className={`shrink-0 mt-3 relative w-5 h-5 ${
 isOpen ? 'text-teal': 'text-muted group-hover:text-teal'
 } transition-colors`}
 >
 <span className="absolute left-0 right-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
 <span
 className={`absolute left-1/2 top-0 bottom-0 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300 ${
 isOpen ? 'scale-y-0': 'scale-y-100'
 }`}
 />
 </span>
 </button>
 </li>
 );
 })}
 </ul>
 );
}
