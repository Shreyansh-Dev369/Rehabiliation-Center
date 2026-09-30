import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'emergency' | 'white';
type Size = 'base' | 'sm' | 'lg';

const variants: Record<Variant, string> = {
 // Teal solid, white text, soft teal shadow, lifts on hover
 primary:
 'bg-teal text-white shadow-[0_4px_16px_rgba(200, 78, 133,0.25)] hover:bg-teal-dark hover:shadow-[0_8px_28px_rgba(200, 78, 133,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]',

 // White fill, ink text, subtle border + shadow
 secondary:
 'bg-white text-ink border border-border-standard shadow-[0_2px_10px_rgba(17,17,17,0.06)] hover:border-teal hover:text-teal hover:shadow-[0_6px_20px_rgba(200, 78, 133,0.15)] hover:-translate-y-0.5 active:translate-y-0',

 // Transparent, ink text, arrow-led
 ghost:
 'bg-transparent text-ink hover:text-teal',

 // Red CTA for emergency only
 emergency:
 'bg-emergency text-white shadow-[0_4px_16px_rgba(160, 31, 77,0.25)] hover:bg-[#7d1539] hover:shadow-[0_8px_28px_rgba(160, 31, 77,0.35)] hover:-translate-y-0.5 active:translate-y-0',

 // White button on dark backgrounds
 white:
 'bg-white text-ink shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:bg-teal-muted hover:-translate-y-0.5 active:translate-y-0',
};

const sizes: Record<Size, string> = {
 sm: 'px-4 md:px-5 py-2 md:py-2.5 text-sm',
 base: 'px-5 md:px-7 py-3 md:py-3.5 text-sm md:text-base',
 lg: 'px-6 md:px-8 py-3.5 md:py-4 text-base md:text-lg',
};

type Props = {
 href?: string;
 variant?: Variant;
 size?: Size;
 children: ReactNode;
 className?: string;
 withArrow?: boolean;
 withEmergencyDot?: boolean;
 'aria-label'?: string;
 onClick?: () => void;
 type?: 'button' | 'submit';
};

function Arrow() {
 return (
 <svg
 width="16"
 height="16"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="transition-transform duration-200 group-hover:translate-x-1"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.8"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 );
}

export function Button({
 href,
 variant = 'primary',
 size = 'base',
 children,
 className = '',
 withArrow = false,
 withEmergencyDot,
 onClick,
 type = 'button',...rest
}: Props) {
 if (href?.startsWith('https://wa.me/')) {
 return null;
 }

 const base =
 'group inline-flex max-w-full items-center justify-center gap-2 rounded-full font-body font-medium text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal';

 const classes = cn(base, variants[variant], sizes[size], className);

 const content = (
 <>
 {withEmergencyDot && (
 <span className="emergency-dot inline-block w-2 h-2 rounded-full bg-white" aria-hidden />
 )}
 <span className="min-w-0 break-words">{children}</span>
 {withArrow && <Arrow />}
 </>
 );

 if (href) {
 const isExternal = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:');
 if (isExternal) {
 return (
 <a href={href} className={classes} {...rest}>
 {content}
 </a>
 );
 }
 return (
 <Link href={href} className={classes} {...rest}>
 {content}
 </Link>
 );
 }

 return (
 <button type={type} className={classes} onClick={onClick} {...rest}>
 {content}
 </button>
 );
}
