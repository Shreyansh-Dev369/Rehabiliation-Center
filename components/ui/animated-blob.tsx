'use client';

import { motion } from 'framer-motion';

type Props = {
 className?: string;
};

/**
 * A slow-drifting pink blob used as an ambient section background.
 * Two layered motion blurs drift independently in a long, organic loop.
 */
export function AnimatedBlob({ className = '' }: Props) {
 return (
 <div
 aria-hidden
 className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
 >
 {/* Primary teal blob — faster drift */}
 <motion.div
 initial={{ x: '-15%', y: '10%' }}
 animate={{
 x: ['-15%', '45%', '30%', '-10%', '-15%'],
 y: ['10%', '30%', '60%', '45%', '10%'],
 scale: [1, 1.12, 0.9, 1.05, 1],
 }}
 transition={{
 duration: 14,
 repeat: Infinity,
 ease: 'easeInOut',
 }}
 className="absolute top-0 left-0 w-[720px] h-[720px] rounded-full bg-teal/25 blur-[120px]"
 />

 {/* Secondary sage blob — faster counter-drift */}
 <motion.div
 initial={{ x: '60%', y: '50%' }}
 animate={{
 x: ['60%', '20%', '50%', '75%', '60%'],
 y: ['50%', '20%', '5%', '35%', '50%'],
 scale: [1, 0.85, 1.18, 0.95, 1],
 }}
 transition={{
 duration: 18,
 repeat: Infinity,
 ease: 'easeInOut',
 }}
 className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-teal-sage/20 blur-[140px]"
 />
 </div>
 );
}
