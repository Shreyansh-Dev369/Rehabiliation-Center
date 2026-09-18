'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE, telLink } from '@/lib/site';
import { trackEvent, trackPhoneClick } from '@/lib/analytics';

type Status = 'idle' | 'submitting' | 'success' | 'error';

type Props = {
 source?: string; // which page is this form on — passed to the API for triage
 variant?: 'light' | 'dark';
};

type Attribution = {
 pagePath: string;
 referrer: string;
 utmSource: string;
 utmMedium: string;
 utmCampaign: string;
 utmTerm: string;
 utmContent: string;
 gclid: string;
 gbraid: string;
 wbraid: string;
};

const emptyAttribution: Attribution = {
 pagePath: '',
 referrer: '',
 utmSource: '',
 utmMedium: '',
 utmCampaign: '',
 utmTerm: '',
 utmContent: '',
 gclid: '',
 gbraid: '',
 wbraid: '',
};

const relationships = ['Spouse', 'Parent', 'Sibling', 'Adult child', 'Self', 'Other'];
const substances = ['Alcohol', 'Drug', 'Both', 'Not sure'];
const urgencyLevels = [
 { value: 'Same day', label: 'Same day — emergency' },
 { value: '24-48 hours', label: '24–48 hours — planned' },
 { value: 'Planning', label: 'Planning — no immediate urgency' },
];

export function ContactForm({ source = 'unknown', variant = 'light' }: Props) {
 const [status, setStatus] = useState<Status>('idle');
 const [errorMsg, setErrorMsg] = useState<string | null>(null);
 const [attribution, setAttribution] = useState<Attribution>(emptyAttribution);

 const isDark = variant === 'dark';

 useEffect(() => {
 const params = new URLSearchParams(window.location.search);
 setAttribution({
 pagePath: `${window.location.pathname}${window.location.search}`,
 referrer: document.referrer,
 utmSource: params.get('utm_source') || '',
 utmMedium: params.get('utm_medium') || '',
 utmCampaign: params.get('utm_campaign') || '',
 utmTerm: params.get('utm_term') || '',
 utmContent: params.get('utm_content') || '',
 gclid: params.get('gclid') || '',
 gbraid: params.get('gbraid') || '',
 wbraid: params.get('wbraid') || '',
 });
 }, []);

 const inputClass = `w-full px-5 py-3 rounded-2xl text-base transition-colors focus:outline-none focus:ring-2 focus:ring-teal/40 ${
 isDark
 ? 'bg-white/5 border border-white/15 text-white placeholder:text-white/40 focus:border-teal-sage': 'bg-white border border-border-light text-ink placeholder:text-muted focus:border-teal'
 }`;
 const labelClass = `block font-mono text-[10px] uppercase tracking-widest mb-2 ${
 isDark ? 'text-white/70': 'text-muted'
 }`;

 async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
 e.preventDefault();
 const form = e.currentTarget;
 setErrorMsg(null);
 setStatus('submitting');

 const formData = new FormData(form);
 const payload = {
 name: String(formData.get('name') || ''),
 phone: String(formData.get('phone') || ''),
 relationship: String(formData.get('relationship') || ''),
 substance: String(formData.get('substance') || ''),
 urgency: String(formData.get('urgency') || ''),
 message: String(formData.get('message') || ''),
 honeypot: String(formData.get('company') || ''), // hidden anti-spam
 source,
 attribution,
 };

 try {
 const res = await fetch('/contact.php', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify(payload),
 });
 const data = await res.json();
 if (!res.ok || !(data.success || data.ok)) {
 throw new Error(data.message || data.error || 'Submission failed. Please call us directly.');
 }
 setStatus('success');
 trackEvent('lead_form_success', {
 cta_location: 'contact_form',
 source,
 page_path: attribution.pagePath || undefined,
 });
 form.reset();
 } catch (err) {
 setErrorMsg(err instanceof Error ? err.message: 'Something went wrong.');
 setStatus('error');
 }
 }

 return (
 <div className="relative">
 <AnimatePresence mode="wait">
 {status === 'success' ? (
 <motion.div
 key="success"
 initial={{ opacity: 0, y: 16 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.4 }}
 className={`rounded-card p-10 md:p-12 text-center ${
 isDark
 ? 'border border-white/15 bg-white/5': 'border border-border-light bg-teal-muted/30'
 }`}
 >
 <div
 className={`inline-flex items-center justify-center w-14 h-14 rounded-full mb-5 ${
 isDark ? 'bg-teal-sage/20 text-teal-sage': 'bg-teal text-white'
 }`}
 >
 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
 <path
 d="M5 12l5 5L20 7"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </div>
 <h3
 className={`font-display text-2xl md:text-3xl leading-tight mb-3 ${
 isDark ? 'text-white': 'text-ink'
 }`}
 >
 Thank you. We&rsquo;ll call back within 15 minutes.
 </h3>
 <p
 className={`text-[15px] leading-relaxed max-w-md mx-auto ${
 isDark ? 'text-white/70': 'text-body'
 }`}
 >
 Your enquiry has reached our admissions team. Someone will call the number you
 provided within 15 minutes. If you need faster contact, call {SITE.phone} directly.
 </p>
 <a
 href={telLink}
 onClick={() => trackPhoneClick({ cta_location: 'contact_form_success', source })}
 className={`mt-6 inline-flex items-center gap-2 text-sm font-medium ${
 isDark ? 'text-teal-sage hover:text-white': 'text-teal'
 }`}
 >
 Call {SITE.phone} →
 </a>
 </motion.div>
 ): (
 <motion.form
 key="form"
 initial={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onSubmit={handleSubmit}
 className={`rounded-card p-6 md:p-8 lg:p-10 ${
 isDark
 ? 'border border-white/15 bg-white/5 backdrop-blur-sm': 'border border-border-light bg-white shadow-[0_6px_24px_rgba(17,17,17,0.05)]'
 }`}
 noValidate
 >
 {/* Honeypot — hidden from humans */}
 <input
 type="text"
 name="company"
 autoComplete="off"
 tabIndex={-1}
 aria-hidden="true"
 style={{
 position: 'absolute',
 left: '-9999px',
 width: '1px',
 height: '1px',
 opacity: 0,
 }}
 />

 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
 <div>
 <label htmlFor="name" className={labelClass}>
 Your name <span className="text-emergency">*</span>
 </label>
 <input
 id="name"
 name="name"
 type="text"
 required
 maxLength={120}
 autoComplete="name"
 className={inputClass}
 placeholder="Full name"
 />
 </div>

 <div>
 <label htmlFor="phone" className={labelClass}>
 Phone number <span className="text-emergency">*</span>
 </label>
 <input
 id="phone"
 name="phone"
 type="tel"
 required
 inputMode="tel"
 maxLength={40}
 autoComplete="tel"
 className={inputClass}
 placeholder="+91 9XXXX XXXXX"
 />
 </div>

 <div>
 <label htmlFor="relationship" className={labelClass}>
 Relationship to patient
 </label>
 <select id="relationship" name="relationship" className={inputClass} defaultValue="">
 <option value="">Select one</option>
 {relationships.map((r) => (
 <option key={r} value={r}>
 {r}
 </option>
 ))}
 </select>
 </div>

 <div>
 <label htmlFor="substance" className={labelClass}>
 Substance
 </label>
 <select id="substance" name="substance" className={inputClass} defaultValue="">
 <option value="">Select one</option>
 {substances.map((s) => (
 <option key={s} value={s}>
 {s}
 </option>
 ))}
 </select>
 </div>

 <div className="md:col-span-2">
 <label htmlFor="urgency" className={labelClass}>
 Urgency
 </label>
 <select id="urgency" name="urgency" className={inputClass} defaultValue="">
 <option value="">Select one</option>
 {urgencyLevels.map((u) => (
 <option key={u.value} value={u.value}>
 {u.label}
 </option>
 ))}
 </select>
 </div>

 <div className="md:col-span-2">
 <label htmlFor="message" className={labelClass}>
 Brief message (optional)
 </label>
 <textarea
 id="message"
 name="message"
 rows={4}
 maxLength={500}
 className={inputClass}
 placeholder="Anything our admissions team should know?"
 />
 </div>
 </div>

 <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
 <p
 className={`text-xs leading-relaxed max-w-md ${
 isDark ? 'text-white/55': 'text-muted'
 }`}
 >
 Confidential. Your information is never shared outside our clinical team without
 your explicit consent.
 </p>

 <button
 type="submit"
 disabled={status === 'submitting'}
 className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-medium shadow-[0_4px_16px_rgba(200, 78, 133,0.25)] transition-all whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed ${
 isDark
 ? 'bg-teal-sage text-ink hover:bg-white': 'bg-teal text-white hover:bg-teal-dark hover:-translate-y-0.5'
 }`}
 >
 {status === 'submitting' ? (
 <>
 <svg
 className="animate-spin h-4 w-4"
 viewBox="0 0 24 24"
 fill="none"
 aria-hidden
 >
 <circle
 cx="12"
 cy="12"
 r="10"
 stroke="currentColor"
 strokeWidth="3"
 strokeOpacity="0.25"
 />
 <path
 d="M12 2a10 10 0 0 1 10 10"
 stroke="currentColor"
 strokeWidth="3"
 strokeLinecap="round"
 />
 </svg>
 Sending…
 </>
 ): (
 <>
 Request a callback
 <svg
 width="16"
 height="16"
 viewBox="0 0 16 16"
 fill="none"
 aria-hidden
 className="transition-transform group-hover:translate-x-1"
 >
 <path
 d="M5 8H11M11 8L8 5M11 8L8 11"
 stroke="currentColor"
 strokeWidth="1.8"
 strokeLinecap="round"
 strokeLinejoin="round"
 />
 </svg>
 </>
 )}
 </button>
 </div>

 {status === 'error' && errorMsg && (
 <div
 className={`mt-5 rounded-2xl px-4 py-3 text-sm ${
 isDark
 ? 'bg-emergency/15 border border-emergency/30 text-white': 'bg-emergency/5 border border-emergency/20 text-emergency'
 }`}
 >
 {errorMsg}
 </div>
 )}
 </motion.form>
 )}
 </AnimatePresence>
 </div>
 );
}
