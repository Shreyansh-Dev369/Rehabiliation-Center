'use client';

import { useState } from 'react';
import { SITE, telLink } from '@/lib/site';
import { X, Phone, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { trackPhoneClick } from '@/lib/analytics';

export function UtilityBar() {
 const [visible, setVisible] = useState(true);

 return (
 <AnimatePresence>
 {visible && (
 <motion.div
 initial={{ height: 0, opacity: 0 }}
 animate={{ height: 'auto', opacity: 1 }}
 exit={{ height: 0, opacity: 0 }}
 transition={{ duration: 0.3, ease: 'easeOut' }}
 className="relative overflow-hidden bg-gradient-to-r from-teal-band via-teal-dark to-teal-band text-white"
 >
 <div className="max-w-container mx-auto px-5 md:px-6 h-11 flex items-center justify-between gap-4">
            {/* Live pulse indicator for the approval badge */}
 <div className="flex items-center gap-2.5">
 <span className="relative flex h-2 w-2" aria-hidden>
 <span className="absolute inline-flex h-full w-full rounded-full bg-teal-sage opacity-75 animate-ping" />
 <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-sage" />
 </span>
 <span className="hidden sm:flex items-center gap-2 text-[13px] text-white/90">
 <ShieldCheck className="w-3.5 h-3.5 text-teal-sage" strokeWidth={2} />
 Government approved centre
 </span>
 <span className="sm:hidden text-[13px] text-white/90 font-medium">Admitting now</span>
 </div>

 {/* Centered announcement */}
 <p className="hidden md:block text-[13px] text-white/95 text-center">
 Confidential admissions desk answering calls 24×7 — your family doesn&rsquo;t have to
 wait.
 </p>

 {/* Right side — call pill + close */}
 <div className="flex items-center gap-2">
 <a
 href={telLink}
 onClick={() => trackPhoneClick({ cta_location: 'utility_bar' })}
 className="inline-flex items-center gap-1.5 text-[13px] text-white hover:text-teal-sage transition-colors font-medium"
 >
 <Phone className="w-3.5 h-3.5" strokeWidth={2} />
 <span className="hidden sm:inline">{SITE.phone}</span>
 <span className="sm:hidden">Call</span>
 </a>
 <button
 type="button"
 aria-label="Dismiss announcement"
 onClick={() => setVisible(false)}
 className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
 >
 <X className="w-3 h-3" strokeWidth={2.5} />
 </button>
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 );
}
