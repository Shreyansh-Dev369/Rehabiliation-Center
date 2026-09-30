'use client';

import React from 'react';
import {
 ArrowRight,
 Phone,
 ShieldCheck,
 Award,
 Lock,
 HeartPulse,
 Users,
 Leaf,
 BriefcaseMedical,
 BadgeCheck,
} from 'lucide-react';
import { SITE, telLink, waLink } from '@/lib/site';

const TRUST_SIGNALS = [
 { name: 'UP Health Dept.', icon: ShieldCheck },
 { name: 'NABH Aligned', icon: Award },
 { name: 'Confidential', icon: Lock },
 { name: '24×7 Admissions', icon: HeartPulse },
 { name: '12-Step Program', icon: Users },
 { name: 'Holistic Care', icon: Leaf },
 { name: 'withdrawal monitoring', icon: BriefcaseMedical },
 { name: 'Approved', icon: BadgeCheck },
];

const StatItem = ({ value, label }: { value: string; label: string }) => (
 <div className="flex flex-col items-center justify-center transition-transform hover:-translate-y-1 cursor-default">
 <span className="text-xl font-bold text-white sm:text-2xl">{value}</span>
 <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium sm:text-xs">
 {label}
 </span>
 </div>
);

export default function GlassmorphismHero() {
 return (
 <div className="relative w-full bg-zinc-950 text-white overflow-hidden font-sans">
 <style>{`
 @keyframes fadeSlideIn {
 from { opacity: 0; transform: translateY(20px); }
 to { opacity: 1; transform: translateY(0); }
 }
 @keyframes marquee {
 from { transform: translateX(0); }
 to { transform: translateX(-50%); }
 }.animate-fade-in {
 animation: fadeSlideIn 0.8s ease-out forwards;
 opacity: 0;
 }.animate-marquee {
 animation: marquee 40s linear infinite;
 }.delay-100 { animation-delay: 0.1s; }.delay-200 { animation-delay: 0.2s; }.delay-300 { animation-delay: 0.3s; }.delay-400 { animation-delay: 0.4s; }.delay-500 { animation-delay: 0.5s; }
 `}</style>

 {/* Background family photo with fade mask */}
 <div
 className="absolute inset-0 z-0 bg-[url(/hero-family.jpg)] bg-cover bg-center opacity-30"
 style={{
 maskImage:
 'linear-gradient(180deg, transparent, black 0%, black 70%, transparent)',
 WebkitMaskImage:
 'linear-gradient(180deg, transparent, black 0%, black 70%, transparent)',
 }}
 />

 <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24 pb-12 sm:px-6 md:pt-32 md:pb-20 lg:px-8">
 <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-start">

 {/* LEFT COLUMN */}
 <div className="lg:col-span-7 flex flex-col justify-center space-y-8 pt-8">
 {/* Badge */}
 <div className="animate-fade-in delay-100">
 <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-md transition-colors hover:bg-white/10">
 <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
 Government approved
 <ShieldCheck className="w-3.5 h-3.5 text-teal-sage" />
 </span>
 </div>
 </div>

 {/* Heading */}
 <h1
 className="animate-fade-in delay-200 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium tracking-tighter leading-[0.9]"
 style={{
 maskImage: 'linear-gradient(180deg, black 0%, black 80%, transparent 100%)',
 WebkitMaskImage:
 'linear-gradient(180deg, black 0%, black 80%, transparent 100%)',
 }}
 >
 Recovery begins<br />
 <span className="bg-gradient-to-br from-white via-white to-teal-sage bg-clip-text text-transparent">
 with one call
 </span>
 <br />
 That Changes Everything
 </h1>

 {/* Description */}
 <p className="animate-fade-in delay-300 max-w-xl text-lg text-zinc-400 leading-relaxed">
 SimranShri helps families across Noida and Delhi NCR navigate alcohol addiction,
 drug rehabilitation, and detox — privately, compassionately, and with clinical
 structure at every step.
 </p>

 {/* CTA Buttons */}
 <div className="animate-fade-in delay-400 flex flex-col sm:flex-row gap-4">
 <a
 href={telLink}
 className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-zinc-950 transition-all hover:scale-[1.02] hover:bg-zinc-200 active:scale-[0.98]"
 >
 Call Admissions
 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
 </a>

 <a
 href={waLink()}
 className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-white/20"
 >
 <Phone className="w-4 h-4 fill-current" />
 WhatsApp Now
 </a>
 </div>
 </div>

 {/* RIGHT COLUMN */}
 <div className="lg:col-span-5 space-y-6 lg:mt-12">
 {/* Stats Card */}
 <div className="animate-fade-in delay-500 relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl shadow-2xl">
 <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-white/5 blur-3xl pointer-events-none" />

 <div className="relative z-10">
 <div className="flex items-center gap-4 mb-8">
 <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
 <HeartPulse className="h-6 w-6 text-white" />
 </div>
 <div>
 <div className="text-3xl font-bold tracking-tight text-white">2,000+</div>
 <div className="text-sm text-zinc-400">Families Helped</div>
 </div>
 </div>

 {/* Recovery success bar */}
 <div className="space-y-3 mb-8">
 <div className="flex justify-between text-sm">
 <span className="text-zinc-400">Recovery Programs Completed</span>
 <span className="text-white font-medium">94%</span>
 </div>
 <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/50">
 <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-white to-zinc-400" />
 </div>
 </div>

 <div className="h-px w-full bg-white/10 mb-6" />

 {/* Mini stats */}
 <div className="grid grid-cols-3 gap-4 text-center">
 <StatItem value="7+" label="Years" />
 <div className="w-px h-full bg-white/10 mx-auto" />
 <StatItem value="24/7" label="Admissions" />
 <div className="w-px h-full bg-white/10 mx-auto" />
 <StatItem value="10" label="Cities" />
 </div>

 {/* Tag Pills */}
 <div className="mt-8 flex flex-wrap gap-2">
 <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
 <span className="relative flex h-2 w-2">
 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-sage opacity-75"></span>
 <span className="relative inline-flex rounded-full h-2 w-2 bg-pink"></span>
 </span>
 ADMITTING NOW
 </div>
 <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium tracking-wide text-zinc-300">
 <BadgeCheck className="w-3 h-3 text-teal-sage" />
 Approved
 </div>
 </div>
 </div>
 </div>

 {/* Marquee Card — Trust Signals */}
 <div className="animate-fade-in delay-500 relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 py-8 backdrop-blur-xl">
 <h3 className="mb-6 px-8 text-sm font-medium text-zinc-400">
 Trusted across Delhi NCR
 </h3>

 <div
 className="relative flex overflow-hidden"
 style={{
 maskImage:
 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
 WebkitMaskImage:
 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
 }}
 >
 <div className="animate-marquee flex gap-12 whitespace-nowrap px-4">
 {[...TRUST_SIGNALS,...TRUST_SIGNALS,...TRUST_SIGNALS].map((item, i) => (
 <div
 key={i}
 className="flex items-center gap-2 opacity-50 transition-all hover:opacity-100 hover:scale-105 cursor-default grayscale hover:grayscale-0"
 >
 <item.icon className="h-5 w-5 text-white" strokeWidth={1.8} />
 <span className="text-base font-semibold text-white tracking-tight">
 {item.name}
 </span>
 </div>
 ))}
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
}
