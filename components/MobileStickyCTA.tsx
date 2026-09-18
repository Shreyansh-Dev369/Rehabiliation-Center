'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { telLink, waLink } from '@/lib/site';
import { trackPhoneClick } from '@/lib/analytics';

export function MobileStickyCTA() {
  return (
    <div className="mobile-sticky-cta" aria-label="Mobile contact actions">
      <a
        className="mobile-sticky-cta__button mobile-sticky-cta__button--call"
        href={telLink}
        onClick={() => trackPhoneClick({ cta_location: 'mobile_sticky_bar' })}
        aria-label="Call SimranShri admissions"
      >
        <Phone size={16} aria-hidden="true" />
        <span>CALL</span>
      </a>

      <a
        className="mobile-sticky-cta__button mobile-sticky-cta__button--counsellor"
        href={waLink('Hi, I need confidential help for a family member.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to a counsellor on WhatsApp"
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>TALK TO COUNSELLOR</span>
      </a>
    </div>
  );
}
