'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
 children: ReactNode;
 className?: string;
};

export function PanInTitle({ children, className = '' }: Props) {
 return (
 <motion.h2
 initial={{ opacity: 0, x: -120 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: false, amount: 0.2, margin: '-30% 0px -30% 0px' }}
 transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
 className={className}
 >
 {children}
 </motion.h2>
 );
}
