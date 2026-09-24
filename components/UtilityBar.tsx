'use client';

import { useState } from 'react';
import { SITE, telLink } from '@/lib/site';
import { X, Phone, ShieldCheck, MapPin } from 'lucide-react';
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
          className="relative overflow-hidden bg-[#380e22] text-white border-b border-white/5"
        >
          <div className="max-w-[1360px] mx-auto px-4 md:px-6 h-10 flex items-center justify-between gap-4 text-[12.5px] font-normal tracking-wide">
            {/* Left — location badge matching reference */}
            <div className="flex items-center gap-2 text-white/90 shrink-0">
              <MapPin className="w-3.5 h-3.5 text-white/80" strokeWidth={2} />
              <span className="hidden sm:inline">Government approved centre</span>
              <span className="sm:hidden text-white/90 font-medium">Govt. Approved</span>
            </div>

            {/* Center — 24x7 assurance */}
            <div className="hidden lg:flex items-center justify-center gap-2 text-white/95 text-center px-2">
              <ShieldCheck className="w-3.5 h-3.5 text-white/80 shrink-0" strokeWidth={2} />
              <span>
                Confidential admissions desk answering calls 24×7 — your family doesn&rsquo;t have to wait.
              </span>
            </div>

            {/* Right side — phone number + close */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={telLink}
                onClick={() => trackPhoneClick({ cta_location: 'utility_bar' })}
                className="inline-flex items-center gap-1.5 text-white hover:text-teal-sage transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                <span>{SITE.phone}</span>
              </a>
              <button
                type="button"
                aria-label="Dismiss announcement"
                onClick={() => setVisible(false)}
                className="w-5 h-5 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white/70 hover:text-white"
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
