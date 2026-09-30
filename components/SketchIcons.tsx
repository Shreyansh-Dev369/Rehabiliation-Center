'use client';

import { motion } from 'framer-motion';

type IconProps = {
 size?: number;
 className?: string;
};

const TEAL = '#c84e85';

const basePathProps = {
 fill: 'none',
 stroke: 'currentColor',
 strokeWidth: 1.8,
 strokeLinecap: 'round' as const,
 strokeLinejoin: 'round' as const,
};

const svgProps = (size: number) => ({
 width: size,
 height: size,
 viewBox: '0 0 64 64',
 fill: 'none',
 'aria-hidden': true as const,
});

// Slow breathing loop — used on most accents (opacity pulse)
const breathe = {
 animate: { opacity: [0.35, 1, 0.35] },
 transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const },
};

// Scale pulse for dots
const pulseDot = {
 animate: { scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] },
 transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
};

// Gentle rotation — for compass / recycle
const spin = (duration = 18) => ({
 animate: { rotate: 360 },
 transition: { duration, repeat: Infinity, ease: 'linear' as const },
});

// Rising wave — for droplet
const rise = {
 animate: { y: [0, -2, 0] },
 transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' as const },
};

/** Cup/glass — teal liquid line breathes */
export function IconCup({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M18 14 C 18 13, 19 13, 20 13 L 44 13 C 45 13, 46 13, 46 14 L 44 46 C 43.7 50, 40 52, 32 52 C 24 52, 20.3 50, 20 46 Z"
 />
 <path {...basePathProps} d="M46 20 C 50 21, 52 24, 51 28 C 50 32, 48 34, 44 34" />
 <motion.path
 {...basePathProps}
 d="M23 22 L 41 22"
 stroke={TEAL}
 strokeWidth={2.4}
 {...breathe}
 />
 </svg>
 );
}

/** Pill — teal seam breathes */
export function IconPill({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M14 24 C 14 18, 18 14, 24 14 L 40 14 C 46 14, 50 18, 50 24 L 50 40 C 50 46, 46 50, 40 50 L 24 50 C 18 50, 14 46, 14 40 Z"
 transform="rotate(-35 32 32)"
 />
 <motion.path
 {...basePathProps}
 d="M19 39 L 45 25"
 stroke={TEAL}
 strokeWidth={2.4}
 {...breathe}
 />
 <motion.circle cx="23" cy="36" r="1" fill={TEAL} {...pulseDot} />
 <motion.circle
 cx="28"
 cy="33"
 r="1"
 fill={TEAL}
 animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
 transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
 />
 </svg>
 );
}

/** Droplet — teal inner curve rises and falls */
export function IconDroplet({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M32 12 C 28 20, 20 28, 20 38 C 20 46, 25 52, 32 52 C 39 52, 44 46, 44 38 C 44 28, 36 20, 32 12 Z"
 />
 <motion.path
 {...basePathProps}
 d="M27 38 C 27 42, 29 44, 32 44"
 stroke={TEAL}
 strokeWidth={2.4}
 {...rise}
 />
 </svg>
 );
}

/** Family — bridge line between figures breathes */
export function IconFamily({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <circle {...basePathProps} cx="22" cy="20" r="5" />
 <circle {...basePathProps} cx="42" cy="20" r="5" />
 <path
 {...basePathProps}
 d="M14 50 C 14 40, 18 34, 22 34 C 26 34, 30 40, 30 50"
 />
 <path
 {...basePathProps}
 d="M34 50 C 34 40, 38 34, 42 34 C 46 34, 50 40, 50 50"
 />
 <motion.path
 {...basePathProps}
 d="M28 44 L 36 44"
 stroke={TEAL}
 strokeWidth={2.4}
 {...breathe}
 />
 </svg>
 );
}

/** Speech bubble — teal dialog lines breathe in sequence */
export function IconSpeech({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M12 18 C 12 15, 14 13, 18 13 L 46 13 C 50 13, 52 15, 52 18 L 52 36 C 52 39, 50 41, 46 41 L 28 41 L 20 50 L 20 41 L 18 41 C 14 41, 12 39, 12 36 Z"
 />
 {[
 { d: 'M20 22 C 22 21, 26 21, 28 22', delay: 0 },
 { d: 'M20 28 C 24 27, 34 27, 38 28', delay: 0.3 },
 { d: 'M20 34 C 22 33, 28 33, 30 34', delay: 0.6 },
 ].map((line, i) => (
 <motion.path
 key={i}
 {...basePathProps}
 d={line.d}
 stroke={TEAL}
 strokeWidth={2}
 animate={{ opacity: [0.25, 1, 0.25] }}
 transition={{
 duration: 2.4,
 repeat: Infinity,
 ease: 'easeInOut',
 delay: line.delay,
 }}
 />
 ))}
 </svg>
 );
}

/** Compass — needle rotates slowly */
export function IconCompass({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <circle {...basePathProps} cx="32" cy="32" r="20" />
 <motion.g style={{ transformOrigin: '32px 32px' }} {...spin(16)}>
 <path {...basePathProps} d="M32 18 L 37 32 L 32 46 L 27 32 Z" fill={TEAL} fillOpacity={0.15} stroke={TEAL} />
 </motion.g>
 <circle cx="32" cy="32" r="1.8" fill={TEAL} />
 <path {...basePathProps} d="M32 12 L 32 14" opacity={0.5} />
 <path {...basePathProps} d="M32 50 L 32 52" opacity={0.5} />
 <path {...basePathProps} d="M12 32 L 14 32" opacity={0.5} />
 <path {...basePathProps} d="M50 32 L 52 32" opacity={0.5} />
 </svg>
 );
}

/** Shield — checkmark draws in repeatedly */
export function IconShield({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M32 10 C 26 14, 20 15, 14 15 C 14 30, 16 44, 32 54 C 48 44, 50 30, 50 15 C 44 15, 38 14, 32 10 Z"
 />
 <motion.path
 {...basePathProps}
 d="M24 30 L 30 37 L 42 24"
 stroke={TEAL}
 strokeWidth={2.6}
 initial={{ pathLength: 0 }}
 animate={{ pathLength: [0, 1, 1, 0] }}
 transition={{
 duration: 3,
 times: [0, 0.4, 0.8, 1],
 repeat: Infinity,
 ease: 'easeInOut',
 }}
 />
 </svg>
 );
}

/** Lock — keyhole pulse */
export function IconLock({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <rect {...basePathProps} x="16" y="28" width="32" height="24" rx="3" />
 <path
 {...basePathProps}
 d="M22 28 L 22 20 C 22 14, 26 10, 32 10 C 38 10, 42 14, 42 20 L 42 28"
 />
 <motion.circle cx="32" cy="38" r="2.5" fill={TEAL} {...pulseDot} />
 <motion.path
 {...basePathProps}
 d="M32 40 L 32 46"
 stroke={TEAL}
 strokeWidth={2.4}
 {...breathe}
 />
 </svg>
 );
}

/** Heart — heartbeat line draws across repeatedly */
export function IconHeart({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <motion.path
 {...basePathProps}
 d="M32 50 C 14 38, 10 28, 14 20 C 18 13, 27 13, 32 22 C 37 13, 46 13, 50 20 C 54 28, 50 38, 32 50 Z"
 animate={{ scale: [1, 1.06, 1] }}
 transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
 style={{ transformOrigin: '32px 32px' }}
 />
 <motion.path
 {...basePathProps}
 d="M14 32 L 22 32 L 26 26 L 30 38 L 34 28 L 38 32 L 50 32"
 stroke={TEAL}
 strokeWidth={2.4}
 initial={{ pathLength: 0 }}
 animate={{ pathLength: [0, 1, 1, 0] }}
 transition={{
 duration: 2.4,
 times: [0, 0.5, 0.8, 1],
 repeat: Infinity,
 ease: 'easeInOut',
 }}
 />
 </svg>
 );
}

/** Hands — connecting line breathes */
export function IconHands({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <path
 {...basePathProps}
 d="M12 32 C 12 26, 14 22, 18 22 L 18 32 L 24 32 L 24 40 C 24 46, 20 50, 14 50 C 12 50, 11 48, 11 46 Z"
 />
 <path
 {...basePathProps}
 d="M52 32 C 52 26, 50 22, 46 22 L 46 32 L 40 32 L 40 40 C 40 46, 44 50, 50 50 C 52 50, 53 48, 53 46 Z"
 />
 <motion.path
 {...basePathProps}
 d="M24 34 L 40 34"
 stroke={TEAL}
 strokeWidth={2.6}
 {...breathe}
 />
 <motion.circle cx="32" cy="20" r="4" fill={TEAL} fillOpacity={0.2} stroke={TEAL} {...pulseDot} />
 </svg>
 );
}

/** Clock — hour hand rotates slowly */
export function IconClock({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <circle {...basePathProps} cx="32" cy="32" r="20" />
 <motion.g style={{ transformOrigin: '32px 32px' }} {...spin(12)}>
 <path {...basePathProps} d="M32 32 L 32 20" stroke={TEAL} strokeWidth={2.4} />
 </motion.g>
 <motion.g
 style={{ transformOrigin: '32px 32px' }}
 animate={{ rotate: 360 }}
 transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
 >
 <path {...basePathProps} d="M32 32 L 40 38" />
 </motion.g>
 <circle cx="32" cy="32" r="1.5" fill={TEAL} />
 <path {...basePathProps} d="M32 14 L 32 16" opacity={0.5} />
 <path {...basePathProps} d="M32 48 L 32 50" opacity={0.5} />
 <path {...basePathProps} d="M14 32 L 16 32" opacity={0.5} />
 <path {...basePathProps} d="M48 32 L 50 32" opacity={0.5} />
 </svg>
 );
}

/** Recycle — rotating around */
export function IconRecycle({ size = 48, className = '' }: IconProps) {
 return (
 <svg {...svgProps(size)} className={className}>
 <motion.g style={{ transformOrigin: '32px 32px' }} {...spin(20)}>
 <path {...basePathProps} d="M18 22 C 22 14, 30 10, 38 14 C 46 18, 50 26, 48 34" stroke={TEAL} strokeWidth={2.2} />
 <path {...basePathProps} d="M46 14 L 48 22 L 40 24" stroke={TEAL} strokeWidth={2.2} />
 <path {...basePathProps} d="M46 42 C 42 50, 34 54, 26 50 C 18 46, 14 38, 16 30" />
 <path {...basePathProps} d="M18 50 L 16 42 L 24 40" />
 </motion.g>
 </svg>
 );
}
