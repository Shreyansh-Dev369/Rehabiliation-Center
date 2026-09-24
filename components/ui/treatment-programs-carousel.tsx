'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

export interface TreatmentProgram {
  image: string;
  category: string;
  title: string;
  href: string;
}

export const defaultPrograms: TreatmentProgram[] = [
  {
    image: '/cards/new/alcohol-addiction.png',
    category: 'Alcohol',
    title: 'Alcohol De-Addiction',
    href: '/alcohol-addiction-treatment',
  },
  {
    image: '/cards/new/drug-addiction.png',
    category: 'Narcotics',
    title: 'Drug De-Addiction',
    href: '/drug-addiction-treatment',
  },
  {
    image: '/simranshri/Simranshri_counselling_session.jpeg',
    category: 'Monitoring',
    title: 'Withdrawal Monitoring',
    href: '/detox-program-india',
  },
  {
    image: '/simranshri/Simranshri_counselor_counselling.jpeg',
    category: 'Family',
    title: 'Family Therapy',
    href: '/family-therapy-addiction-india',
  },
  {
    image: '/cards/new/de-addiction-counselling.png',
    category: 'Counselling',
    title: 'De-Addiction Counselling',
    href: '/de-addiction-counselling',
  },
  {
    image: '/simranshri/Simranshri_mindfulness_class.jpeg',
    category: 'Aftercare',
    title: 'Relapse Prevention',
    href: '/relapse-prevention-aftercare-india',
  },
];

interface TreatmentProgramsCarouselProps {
  programs?: TreatmentProgram[];
  className?: string;
}

export function TreatmentProgramsCarousel({
  programs = defaultPrograms,
  className = '',
}: TreatmentProgramsCarouselProps) {
  const shouldReduceMotion = useReducedMotion();
  // Duplicate for smooth seamless loop marquee
  const loopPrograms = [...programs, ...programs];

  return (
    <section
      className={`relative w-full overflow-hidden bg-white py-14 md:py-20 border-t border-gray-100 ${className}`}
      aria-label="Treatment Programs"
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#c84e85] block mb-2">
            Clinical Pathways
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[42px] text-[#111111] font-semibold leading-[1.1]">
            Comprehensive recovery programs.
          </h2>
        </motion.div>
        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-sm md:text-base text-[#666666] max-w-md md:text-right leading-relaxed"
        >
          Evidence-based residential care and structured rehabilitation pathways tailored to each individual.
        </motion.p>
      </div>

      {/* MOBILE SNAP SCROLL ROW */}
      <div className="md:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-4 scrollbar-hide [scroll-padding-left:1rem]">
        {programs.map((program, idx) => (
          <Link
            key={`mobile-${program.title}-${idx}`}
            href={program.href}
            className="group/card flex-shrink-0 relative overflow-hidden rounded-[24px] w-[240px] h-[340px] shadow-[0_6px_20px_rgba(0,0,0,0.1)] snap-start block"
          >
            <Image
              src={program.image}
              alt={program.title}
              fill
              sizes="240px"
              className="object-cover grayscale group-hover/card:grayscale-0 transition-all duration-500 group-hover/card:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col justify-end h-full p-5">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/80 mb-1.5 font-semibold">
                {program.category}
              </span>
              <h3 className="font-display text-xl text-white font-medium leading-tight mb-2.5">
                {program.title}
              </h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/90 font-medium">
                Learn more
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform group-hover/card:translate-x-1"
                >
                  <path
                    d="M5 8H11M11 8L8 5M11 8L8 11"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* DESKTOP INFINITE SMOOTH MARQUEE */}
      <div className="hidden md:block overflow-hidden relative w-full">
        {/* Left & Right Edge Fades */}
        <div
          className="absolute left-0 top-0 bottom-0 z-20 pointer-events-none w-28 lg:w-40 bg-gradient-to-r from-white to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute right-0 top-0 bottom-0 z-20 pointer-events-none w-28 lg:w-40 bg-gradient-to-l from-white to-transparent"
          aria-hidden="true"
        />

        <div className="flex gap-6 w-max marquee-track hover:[animation-play-state:paused] py-2">
          {loopPrograms.map((program, idx) => (
            <Link
              key={`desktop-${program.title}-${idx}`}
              href={program.href}
              className="group/card flex-shrink-0 relative overflow-hidden rounded-[28px] w-[340px] lg:w-[360px] h-[460px] lg:h-[480px] shadow-[0_8px_28px_rgba(0,0,0,0.1)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_45px_rgba(200,78,133,0.22)] block"
            >
              <Image
                src={program.image}
                alt={program.title}
                fill
                sizes="(min-width: 1024px) 360px, 340px"
                className="object-cover grayscale group-hover/card:grayscale-0 transition-all duration-700 group-hover/card:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent transition-opacity duration-300 group-hover/card:opacity-90"
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col justify-end h-full p-7">
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/80 font-bold mb-2">
                  {program.category}
                </span>
                <h3 className="font-display text-[26px] text-white font-medium leading-tight mb-3">
                  {program.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-sm text-white/95 font-medium">
                  Learn more
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="transition-transform group-hover/card:translate-x-2 duration-300"
                  >
                    <path
                      d="M5 8H11M11 8L8 5M11 8L8 11"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-track {
          animation: marquee 35s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
            overflow-x: auto;
          }
        }
      `}</style>
    </section>
  );
}
