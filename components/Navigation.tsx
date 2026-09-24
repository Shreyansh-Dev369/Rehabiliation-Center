'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { telLink } from '@/lib/site';
import { trackPhoneClick } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { Phone, Menu, X } from 'lucide-react';
import {
 NavigationMenu,
 NavigationMenuContent,
 NavigationMenuItem,
 NavigationMenuLink,
 NavigationMenuList,
 NavigationMenuPopup,
 NavigationMenuPositioner,
 NavigationMenuTrigger,
 navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu-1';

const treatmentItems = [
 {
 title: 'Alcohol Addiction',
 href: '/alcohol-addiction-treatment',
 description: 'withdrawal monitoring, residential rehab, family therapy for alcohol dependency.',
 },
 {
 title: 'Drug Addiction',
 href: '/drug-addiction-treatment',
 description: 'Evidence-led treatment for opioids, cocaine, and poly-substance abuse.',
 },
 {
 title: 'withdrawal monitoring',
 href: '/detox-program-india',
 description: 'Psychiatrist-led, 24/7 monitored safe withdrawal management.',
 },
 {
 title: 'De-Addiction Counselling',
 href: '/de-addiction-counselling',
 description: 'One-on-one CBT, group therapy, and behavioural deprogramming.',
 },
 {
 title: 'Nasha Mukti Kendra',
 href: '/nasha-mukti-kendra-delhi-ncr',
 description: 'Government approved addiction treatment for families across Delhi NCR.',
 },
 {
 title: 'Family Therapy',
 href: '/family-therapy-addiction-india',
 description: 'Structured family sessions that heal relationships alongside the patient.',
 },
 {
 title: 'Relapse Prevention',
 href: '/relapse-prevention-aftercare-india',
 description: 'continued aftercare guidance to protect long-term recovery.',
 },
];

const resourcesItems = [
 {
 title: 'Rehab Centre Noida',
 href: '/rehab-centre-noida',
 description: 'Local facility page for alcohol rehab, drug rehab, detox, and admissions.',
 },
 {
 title: 'Rehab Centre Delhi',
 href: '/rehab-centre-delhi',
 description: 'Delhi NCR coverage, pickup, family sessions, and aftercare details.',
 },
 {
 title: 'Signs of Addiction',
 href: '/signs-of-addiction',
 description: 'The four-part pattern families learn to read — substance by substance.',
 },
 {
 title: 'Alcohol Withdrawal',
 href: '/alcohol-withdrawal',
 description: 'Timeline, symptoms, and why home detox is unsafe for daily heavy drinkers.',
 },
 {
 title: 'Drug Withdrawal',
 href: '/drug-withdrawal',
 description: 'Heroin, cocaine, marijuana, prescription drugs — what to expect and what is risky.',
 },
 {
 title: 'The Detox Process',
 href: '/detox-process',
 description: 'How a structured withdrawal monitoring actually works, day by day.',
 },
];

const aboutItems = [
 {
 title: 'About SimranShri',
 href: '/about',
 description: 'Our founding story, clinical philosophy, and government approval.',
 },
 {
 title: 'Team',
 href: '/team',
 description: 'Meet the counselling, clinical assessment, and wellness support team.',
 },
 {
 title: 'Facilities',
 href: '/facilities',
 description: 'Our Noida rehabilitation centre — rooms, therapy spaces, gardens.',
 },
 {
 title: 'Admissions Process',
 href: '/admission-process',
 description: 'A step-by-step guide to admitting a loved one — no pressure.',
 },
 {
 title: 'Cost of Rehab',
 href: '/cost-of-rehab-india',
 description: 'Transparent pricing for residential and outpatient programs.',
 },
 {
 title: 'CSR & Outreach',
 href: '/csr',
 description: 'Awareness sessions for schools, colleges, corporates, and community groups.',
 },
];

export function Navigation() {
 const [open, setOpen] = useState(false);
 const [scrolled, setScrolled] = useState(false);

 useEffect(() => {
 const onScroll = () => setScrolled(window.scrollY > 20);
 onScroll();
 window.addEventListener('scroll', onScroll, { passive: true });
 return () => window.removeEventListener('scroll', onScroll);
 }, []);

 // Lock body scroll + listen for Escape while the mobile menu is open.
 useEffect(() => {
 if (!open) return;
 document.body.style.overflow = 'hidden';
 const onKey = (e: KeyboardEvent) => {
 if (e.key === 'Escape') setOpen(false);
 };
 window.addEventListener('keydown', onKey);
 return () => {
 document.body.style.overflow = '';
 window.removeEventListener('keydown', onKey);
 };
 }, [open]);

 return (
 <header className="sticky top-0 z-50">
 <div
 className={`transition-all duration-300 ${
 scrolled
 ? 'bg-white/85 backdrop-blur-xl shadow-[0_2px_16px_rgba(17,17,17,0.06)]': 'bg-white/70 backdrop-blur-sm'
 }`}
 >
 <div className="max-w-[1360px] mx-auto px-4 md:px-6 h-16 md:h-[72px] flex items-center justify-between gap-3 md:gap-4">
 <Link
 href="/"
 aria-label="SimranShri Rehabilitation Centre — home"
 className="shrink-0 inline-flex items-center"
 >
 <Image
 src="/logo-light-bg.png"
 alt="SimranShri Rehabilitation Centre"
 width={290}
 height={120}
 priority
 className="h-10 md:h-12 w-auto"
 />
 </Link>

 {/* Desktop nav */}
 <NavigationMenu className="hidden lg:flex">
 <NavigationMenuList>
 <NavigationMenuItem>
 <NavigationMenuLink
 render={<Link href="/" className={navigationMenuTriggerStyle()} />}
 >
 <span className="relative py-1 font-semibold text-ink">Home<span className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-[#c84e85] rounded-full" /></span></NavigationMenuLink>
 </NavigationMenuItem>

 <NavigationMenuItem>
 <NavigationMenuTrigger>Treatment</NavigationMenuTrigger>
 <NavigationMenuContent>
 <ul className="grid w-[560px] md:grid-cols-2 gap-2 p-3">
 {treatmentItems.map((item) => (
 <li key={item.href}>
 <NavigationMenuLink render={<Link href={item.href} />}>
 <div className="font-body text-[15px] font-semibold text-ink">{item.title}</div>
 <p className="text-xs text-muted leading-snug mt-1">{item.description}</p>
 </NavigationMenuLink>
 </li>
 ))}
 </ul>
 </NavigationMenuContent>
 </NavigationMenuItem>

 <NavigationMenuItem>
 <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
 <NavigationMenuContent>
 <ul className="grid w-[520px] gap-2 p-3">
 {resourcesItems.map((item) => (
 <li key={item.href}>
 <NavigationMenuLink render={<Link href={item.href} />}>
 <div className="font-body text-[15px] font-semibold text-ink">{item.title}</div>
 <p className="text-xs text-muted leading-snug mt-1">{item.description}</p>
 </NavigationMenuLink>
 </li>
 ))}
 </ul>
 </NavigationMenuContent>
 </NavigationMenuItem>

 <NavigationMenuItem>
 <NavigationMenuTrigger>About</NavigationMenuTrigger>
 <NavigationMenuContent>
 <ul className="grid w-[480px] gap-2 p-3">
 {aboutItems.map((item) => (
 <li key={item.href}>
 <NavigationMenuLink render={<Link href={item.href} />}>
 <div className="font-body text-[15px] font-semibold text-ink">{item.title}</div>
 <p className="text-xs text-muted leading-snug mt-1">{item.description}</p>
 </NavigationMenuLink>
 </li>
 ))}
 </ul>
 </NavigationMenuContent>
 </NavigationMenuItem>

 <NavigationMenuItem>
 <NavigationMenuLink
 render={<Link href="/blog" className={navigationMenuTriggerStyle()} />}
 >
 Blog
 </NavigationMenuLink>
 </NavigationMenuItem>

 <NavigationMenuItem>
 <NavigationMenuLink
 render={<Link href="/contact" className={navigationMenuTriggerStyle()} />}
 >
 Contact
 </NavigationMenuLink>
 </NavigationMenuItem>
 </NavigationMenuList>

 <NavigationMenuPositioner>
 <NavigationMenuPopup />
 </NavigationMenuPositioner>
 </NavigationMenu>

 <div className="flex items-center gap-3">
 <a
 href={telLink}
 onClick={() => trackPhoneClick({ cta_location: 'header_desktop' })}
 className="hidden md:inline-flex items-center gap-2 bg-teal text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-[0_4px_14px_rgba(200, 78, 133,0.25)] hover:bg-teal-dark hover:-translate-y-0.5 transition-all"
 >
 <Phone className="w-4 h-4" strokeWidth={2} />
 Call Admissions
 </a>

 <button
 type="button"
 aria-label="Toggle menu"
 aria-expanded={open ? 'true': 'false'}
 onClick={() => setOpen(!open)}
 className="lg:hidden w-10 h-10 rounded-full bg-white border border-border-standard flex items-center justify-center shadow-[0_2px_8px_rgba(17,17,17,0.05)]"
 >
 {open ? <X className="w-5 h-5" />: <Menu className="w-5 h-5" />}
 </button>
 </div>
 </div>
 </div>

 {open && (
 <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white z-40 px-5 py-5 overflow-y-auto">
 <div className="flex items-center justify-between mb-5">
 <span className="font-mono text-[11px] uppercase tracking-widest text-muted">Menu</span>
 <button
 type="button"
 onClick={() => setOpen(false)}
 aria-label="Close menu"
 className="inline-flex items-center gap-2 rounded-full border border-border-standard bg-white text-ink px-4 py-2 text-sm font-medium shadow-[0_2px_8px_rgba(17,17,17,0.05)] hover:text-teal hover:border-teal transition-all"
 >
 <X className="w-4 h-4" strokeWidth={2} />
 Close
 </button>
 </div>
 <nav className="flex flex-col gap-1">
 <Link
 href="/"
 onClick={() => setOpen(false)}
 className="px-4 py-3 rounded-2xl text-ink text-lg hover:bg-teal-muted hover:text-teal transition-all"
 >
 Home
 </Link>

 <div className="mt-2 mb-2 px-4 text-xs uppercase tracking-widest text-muted font-semibold">
 Treatment
 </div>
 {treatmentItems.map((item) => (
 <Link
 key={item.href}
 href={item.href}
 onClick={() => setOpen(false)}
 className="px-4 py-3 rounded-2xl text-ink text-base hover:bg-teal-muted hover:text-teal transition-all"
 >
 {item.title}
 </Link>
 ))}

 <div className="mt-4 mb-2 px-4 text-xs uppercase tracking-widest text-muted font-semibold">
 Resources
 </div>
 {resourcesItems.map((item) => (
 <Link
 key={item.href}
 href={item.href}
 onClick={() => setOpen(false)}
 className="px-4 py-3 rounded-2xl text-ink text-base hover:bg-teal-muted hover:text-teal transition-all"
 >
 {item.title}
 </Link>
 ))}

 <div className="mt-4 mb-2 px-4 text-xs uppercase tracking-widest text-muted font-semibold">
 About
 </div>
 {aboutItems.map((item) => (
 <Link
 key={item.href}
 href={item.href}
 onClick={() => setOpen(false)}
 className="px-4 py-3 rounded-2xl text-ink text-base hover:bg-teal-muted hover:text-teal transition-all"
 >
 {item.title}
 </Link>
 ))}

 <div className="mt-4 space-y-1">
 {[
 { label: 'Blog', href: '/blog' },
 { label: 'Contact', href: '/contact' },
 ].map((item) => (
 <Link
 key={item.href}
 href={item.href}
 onClick={() => setOpen(false)}
 className="px-4 py-3 rounded-2xl text-ink text-lg hover:bg-teal-muted hover:text-teal transition-all block"
 >
 {item.label}
 </Link>
 ))}
 </div>

 <a
 href={telLink}
 onClick={() => trackPhoneClick({ cta_location: 'mobile_menu' })}
 className="mt-6 flex items-center justify-center gap-2 bg-teal text-white text-base font-medium py-4 rounded-full shadow-[0_4px_14px_rgba(200, 78, 133,0.25)]"
 >
 <Phone className="w-4 h-4" strokeWidth={2} />
 Call Admissions
 </a>
 </nav>
 </div>
 )}
 </header>
 );
}
