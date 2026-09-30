'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, ChevronRight, Headphones, Lock, ShieldCheck, Users, Sparkles, ArrowRight, RefreshCw, Shield, Sprout, Sun } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE, telLink, waLink } from '@/lib/site';
import { trackPhoneClick } from '@/lib/analytics';

interface CinematicRecoveryHeroProps {
  className?: string;
}

// Organic SVG Flower Petal with natural curves, realistic gradient & backlight vein
function FlowingTreePetal({
  width = 24,
  height = 32,
  gradientId,
  hasBlur = false,
}: {
  width?: number;
  height?: number;
  gradientId: string;
  hasBlur?: boolean;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 42"
      fill="none"
      className="drop-shadow-md select-none pointer-events-none"
      style={hasBlur ? { filter: 'blur(0.6px)' } : undefined}
    >
      <defs>
        <linearGradient id={gradientId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#ffd3e2" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#f472b6" stopOpacity="0.9" />
          <stop offset="75%" stopColor="#c84e85" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8a2f5b" stopOpacity="0.75" />
        </linearGradient>
        <radialGradient id={`${gradientId}-glow`} cx="40%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Curved organic petal shape */}
      <path
        d="M16 2 C25 7, 31 19, 26 29 C22 37, 10 40, 5 32 C-1 23, 6 9, 16 2 Z"
        fill={`url(#${gradientId})`}
      />
      {/* Translucent sunlight glow on the petal curve */}
      <path
        d="M16 2 C25 7, 31 19, 26 29 C22 37, 10 40, 5 32 C-1 23, 6 9, 16 2 Z"
        fill={`url(#${gradientId}-glow)`}
      />
      {/* Subtle delicate vein ridge */}
      <path
        d="M16 5 C18 13, 19 24, 15 35"
        stroke="rgba(255, 255, 255, 0.6)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CinematicRecoveryHero({ className = '' }: CinematicRecoveryHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  // 3 flowing petals that naturally detach and float from the tree on the right towards the left
  const flowingTreePetals = [
    {
      id: 'petal-upper',
      startTop: '18%',
      startRight: '12%',
      width: 24,
      height: 32,
      duration: 14,
      delay: 0,
      x: [0, -220, -500, -820, -1180],
      y: [0, 45, 100, 170, 260],
      rotate: [18, 75, -20, 55, 110],
      rotateX: [0, 45, 180, 290, 360],
      rotateY: [0, 90, 180, 270, 360],
      scale: [0.85, 1.1, 1.02, 0.92, 0.75],
      opacity: [0, 0.95, 0.9, 0.75, 0],
      blur: false,
    },
    {
      id: 'petal-middle',
      startTop: '28%',
      startRight: '8%',
      width: 28,
      height: 38,
      duration: 16.5,
      delay: 5,
      x: [0, -190, -440, -740, -1080],
      y: [0, 60, 130, 210, 310],
      rotate: [-15, 45, -35, 30, -70],
      rotateX: [0, 70, 150, 270, 360],
      rotateY: [0, 80, 200, 290, 360],
      scale: [0.95, 1.2, 1.1, 0.95, 0.8],
      opacity: [0, 0.92, 0.88, 0.7, 0],
      blur: false,
    },
    {
      id: 'petal-lower',
      startTop: '38%',
      startRight: '16%',
      width: 22,
      height: 30,
      duration: 15,
      delay: 10,
      x: [0, -250, -560, -890, -1240],
      y: [0, 35, 90, 155, 230],
      rotate: [32, -25, 50, -10, 65],
      rotateX: [0, 90, 170, 250, 360],
      rotateY: [0, 120, 220, 310, 360],
      scale: [0.8, 1.05, 0.98, 0.88, 0.7],
      opacity: [0, 0.9, 0.85, 0.65, 0],
      blur: false,
    },
  ];

  // Golden morning sunlight particles hovering near the sunrise & tree canopy
  const sunlightMotes = [
    { top: '22%', right: '24%', size: 6, delay: 0, dur: 6.2 },
    { top: '32%', right: '18%', size: 8, delay: 1.5, dur: 7.5 },
    { top: '42%', right: '28%', size: 5, delay: 2.8, dur: 5.8 },
    { top: '26%', right: '35%', size: 7, delay: 0.8, dur: 6.8 },
    { top: '16%', right: '15%', size: 5, delay: 3.2, dur: 5.4 },
  ];

  // 3-step circular continuous renewal cycle (Reduce / Renew / Reclaim Real Life Once Again)
  const [cycleIndex, setCycleIndex] = useState(0);

  const cycleStages = [
    {
      step: '01',
      badge: 'PHASE 01 • OVERCOME',
      title: 'Drugs, Smoking & Alcohol De-addiction',
      desc: 'Breaking free from dependency loops into safe clinical stability',
      icon: Shield,
      accentColor: '#c84e85',
      glowClass: 'from-[#c84e85]/15 via-[#fca5c6]/10 to-transparent',
      badgeClass: 'bg-rose-50 text-[#8a2f5b] border-rose-200/80',
    },
    {
      step: '02',
      badge: 'PHASE 02 • RESTORE',
      title: 'Clinical Detox & Deep Holistic Healing',
      desc: 'Restoring emotional peace, physical health & mental resilience',
      icon: Sprout,
      accentColor: '#d97706',
      glowClass: 'from-amber-500/15 via-orange-200/10 to-transparent',
      badgeClass: 'bg-amber-50 text-amber-900 border-amber-200/80',
    },
    {
      step: '03',
      badge: 'PHASE 03 • RECLAIM',
      title: 'Living a Real & Healthier Life Once Again',
      desc: 'Reclaiming genuine real life, lifelong sobriety & family happiness',
      icon: Sun,
      accentColor: '#10b981',
      glowClass: 'from-emerald-500/15 via-teal-200/10 to-transparent',
      badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % cycleStages.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [cycleStages.length]);

  const ActiveIcon = cycleStages[cycleIndex].icon;

  return (
    <section
      className={`relative w-full overflow-hidden bg-[#FAF7F8] ${className}`}
      aria-label="Recovery Admissions Hero"
    >
      {/* 1. CINEMATIC LIVING ARTWORK BACKGROUND WITH GENTLE KEN BURNS & WIND FLOAT */}
      <motion.div
        className="absolute inset-0 z-0 origin-[75%_35%]"
        initial={{ scale: 1 }}
        animate={
          shouldReduceMotion
            ? { scale: 1 }
            : {
                scale: [1, 1.035, 1.015, 1.038, 1],
                x: [0, -4, 2, -3, 0],
                y: [0, -3, 3, -2, 0],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Image
          src="/hero-cinematic-sunrise.jpg"
          alt="Serene sunrise over mist-covered mountains with a blossoming tree and a person enjoying freedom"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[85%_center] md:object-[88%_center] lg:object-[right_center]"
          quality={96}
        />
      </motion.div>

      {/* 2. REAL LIVING TREE BREEZE & CANOPY LIGHT-DAPPLE LAYER (Right Side) */}
      {!shouldReduceMotion && (
        <div className="absolute right-0 top-0 bottom-0 w-[45%] pointer-events-none z-[1] overflow-hidden" aria-hidden="true">
          {/* Gentle sunlight shimmer pulsing through the tree branches */}
          <motion.div
            className="absolute top-[12%] right-[8%] w-[380px] h-[380px] rounded-full bg-gradient-to-br from-amber-200/40 via-rose-200/25 to-transparent blur-[85px]"
            animate={{
              opacity: [0.4, 0.75, 0.4],
              scale: [0.95, 1.1, 0.95],
              rotate: [-2, 3, -2],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Organic soft wind sway aura on the tree canopy */}
          <motion.div
            className="absolute top-[8%] right-[2%] w-[480px] h-[520px] bg-radial from-rose-100/30 via-amber-100/15 to-transparent blur-[70px]"
            animate={{
              x: [-6, 8, -6],
              y: [-4, 6, -4],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      )}

      {/* 3. ATMOSPHERIC GRADIENT VEIL
          Smooth translucent wash across the left to maintain readability while keeping the sunrise artwork vibrant */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{
          background:
            'linear-gradient(90deg, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0.82) 32%, rgba(255, 255, 255, 0.58) 50%, rgba(255, 255, 255, 0.18) 68%, rgba(255, 255, 255, 0) 82%)',
        }}
      />

      {/* Mobile / Tablet vertical wash with gentle translucency */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/88 via-white/60 to-transparent lg:hidden z-[2]" />

      {/* 4. SOFT BLUSH SILK WAVE MOTIF (Bottom-Left Corner) */}
      <motion.div
        className="absolute -bottom-8 -left-12 w-[340px] h-[260px] sm:w-[580px] sm:h-[420px] pointer-events-none opacity-60 sm:opacity-85 select-none z-[3]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 0.85, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 500 360" fill="none" className="w-full h-full">
          <defs>
            <linearGradient id="silkGradient1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#c84e85" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#fca5c6" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="silkGradient2" x1="0%" y1="100%" x2="80%" y2="20%">
              <stop offset="0%" stopColor="#e06aa0" stopOpacity="0.35" />
              <stop offset="60%" stopColor="#fde4ee" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40 320 C 80 280, 160 360, 280 270 C 380 190, 430 230, 480 170 L 480 360 L -40 360 Z"
            fill="url(#silkGradient1)"
          />
          <path
            d="M-20 340 C 100 240, 200 310, 320 220 C 400 160, 450 200, 520 140 L 520 360 L -20 360 Z"
            fill="url(#silkGradient2)"
          />
        </svg>
      </motion.div>

      {/* 5. EXACTLY 3 FLOWING PETALS STARTING FROM THE TREE AND DRIFTING NATURALLY */}
      {!shouldReduceMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-[4]" aria-hidden="true">
          {flowingTreePetals.map((petal, i) => (
            <motion.div
              key={petal.id}
              initial={{
                x: petal.x[0],
                y: petal.y[0],
                rotate: petal.rotate[0],
                rotateX: petal.rotateX[0],
                rotateY: petal.rotateY[0],
                scale: petal.scale[0],
                opacity: 0,
              }}
              animate={{
                x: petal.x,
                y: petal.y,
                rotate: petal.rotate,
                rotateX: petal.rotateX,
                rotateY: petal.rotateY,
                scale: petal.scale,
                opacity: petal.opacity,
              }}
              transition={{
                duration: petal.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: petal.delay,
              }}
              style={{
                position: 'absolute',
                top: petal.startTop,
                right: petal.startRight,
                transformStyle: 'preserve-3d',
                perspective: 800,
              }}
            >
              <FlowingTreePetal
                width={petal.width}
                height={petal.height}
                gradientId={`treePetalGrad-${i}`}
                hasBlur={petal.blur}
              />
            </motion.div>
          ))}

          {/* Golden sunbeam particles around the tree */}
          {sunlightMotes.map((mote, i) => (
            <motion.div
              key={`mote-${i}`}
              initial={{ y: 0, opacity: 0.2, scale: 0.8 }}
              animate={{
                y: [-18, 20, -18],
                x: [-10, 10, -10],
                opacity: [0.2, 0.85, 0.2],
                scale: [0.8, 1.3, 0.8],
              }}
              transition={{
                duration: mote.dur,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: mote.delay,
              }}
              style={{
                position: 'absolute',
                top: mote.top,
                right: mote.right,
                width: mote.size,
                height: mote.size,
              }}
              className="rounded-full bg-gradient-to-tr from-amber-200 via-rose-100 to-white shadow-[0_0_12px_rgba(251,191,36,0.85)] pointer-events-none"
            />
          ))}
        </div>
      )}

      {/* 6. INSPIRATIONAL CALLIGRAPHIC SCRIPT IN THE SKY */}
      <motion.div
        className="absolute right-[8%] sm:right-[12%] lg:right-[14%] xl:right-[16%] top-[8%] sm:top-[9%] lg:top-[10%] hidden sm:block select-none pointer-events-none transform -rotate-[7deg] z-10"
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10, rotate: -9 }}
        animate={{ opacity: 1, y: 0, rotate: -7 }}
        transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        aria-hidden="true"
      >
        <div className="relative text-center">
          <span
            className="text-[28px] sm:text-[32px] lg:text-[36px] leading-[1.12] text-[#862551] block drop-shadow-[0_1px_4px_rgba(255,255,255,0.85)] font-medium"
            style={{
              fontFamily: "'Dancing Script', 'Caveat', cursive, Georgia, serif",
              letterSpacing: '0.01em',
            }}
          >
            A healthier
            <br />
            tomorrow
            <br />
            is possible
          </span>
          {/* Organic calligraphic underline flourish with draw-in animation */}
          <svg
            className="w-28 sm:w-36 h-4 text-[#ba3873]/85 mx-auto -mt-1"
            viewBox="0 0 130 18"
            fill="none"
          >
            <motion.path
              d="M4 12 C 40 4, 85 4, 126 13"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
            />
          </svg>
        </div>
      </motion.div>

      {/* 7. FOREGROUND HERO CONTENT CONTAINER */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-24 min-h-0 sm:min-h-[580px] lg:min-h-[680px] flex items-center">
        <div className="w-full lg:max-w-[670px] xl:max-w-[740px]">
          
          {/* 1. EYEBROW BADGE WITH LIVE PULSING DOT */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex items-center gap-2 mb-2.5 sm:mb-4"
          >
            <span className="relative flex h-2 sm:h-2.5 w-2 sm:w-2.5 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c84e85] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 sm:h-2.5 w-2 sm:w-2.5 bg-[#c84e85]" />
            </span>
            <span className="font-body text-[10px] sm:text-[11.5px] lg:text-[12px] font-bold tracking-[0.08em] sm:tracking-[0.14em] uppercase text-[#c84e85] leading-tight">
              GOVERNMENT APPROVED DE-ADDICTION &amp; REHAB CENTRE &mdash; NOIDA &amp; DELHI NCR
            </span>
          </motion.div>

          {/* 2. MAIN HEADLINE WITH DRAWING SWOOSH UNDERLINE */}
          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-display text-[clamp(28px,7.5vw,38px)] sm:text-[46px] md:text-[54px] lg:text-[64px] xl:text-[70px] leading-[1.08] sm:leading-[1.04] text-[#161215] font-semibold tracking-[-0.025em] mb-3.5 sm:mb-5 max-w-[740px]"
          >
            Recovery begins with one
            <br />
            <span className="relative inline-block text-[#c84e85]">
              confidential call.
              {/* Tapered brush swoosh underline that draws smoothly across */}
              <svg
                className="absolute -bottom-1.5 sm:-bottom-2.5 left-0 w-full h-2.5 sm:h-3.5 text-[#c84e85] pointer-events-none"
                viewBox="0 0 320 16"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 11 C 90 2, 230 3, 317 11"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>
          </motion.h1>

          {/* 3. CONTINUOUS CIRCULAR RENEWAL CYCLE (Reduce • Renew • Reclaim Real Life Once Again) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative overflow-hidden rounded-2xl bg-white/85 backdrop-blur-md border border-[#c84e85]/20 p-2 sm:p-3 mb-4 sm:mb-5 shadow-[0_4px_20px_rgba(200,78,133,0.08)] max-w-[560px]"
          >
            {/* Ambient subtle glow background synced to the current active step */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${cycleStages[cycleIndex].glowClass} pointer-events-none transition-all duration-700`}
            />

            <div className="relative flex items-center gap-2.5 sm:gap-4">
              {/* Luxury Spinning 3-Arrow Circular Recycle/Renewal Loop Icon */}
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center">
                {/* Ambient breathing backglow */}
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? {}
                      : {
                          scale: [0.9, 1.15, 0.9],
                          opacity: [0.35, 0.7, 0.35],
                        }
                  }
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 rounded-full blur-md"
                  style={{ backgroundColor: cycleStages[cycleIndex].accentColor }}
                />

                {/* Outer Rotating 3-Arrow Circular Cycle SVG */}
                <motion.svg
                  animate={shouldReduceMotion ? {} : { rotate: 360 }}
                  transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
                  viewBox="0 0 100 100"
                  fill="none"
                  className="w-full h-full relative z-10 drop-shadow-sm"
                >
                  <defs>
                    <linearGradient id="ringGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#c84e85" />
                      <stop offset="100%" stopColor="#f472b6" />
                    </linearGradient>
                    <linearGradient id="ringGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#fbbf24" />
                    </linearGradient>
                    <linearGradient id="ringGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>

                  {/* Faint outer guide orbit */}
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="rgba(200, 78, 133, 0.18)"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />

                  {/* Ribbon 1: Top-Right (Rose) */}
                  <path
                    d="M 50 10 A 40 40 0 0 1 84.6 70"
                    stroke="url(#ringGrad1)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 87 63 L 85 76 L 73 70 Z"
                    fill="#c84e85"
                  />

                  {/* Ribbon 2: Bottom-Center (Amber) */}
                  <path
                    d="M 77 78 A 40 40 0 0 1 18 73"
                    stroke="url(#ringGrad2)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 23 79 L 11 75 L 18 64 Z"
                    fill="#d97706"
                  />

                  {/* Ribbon 3: Left-Top (Emerald) */}
                  <path
                    d="M 14 61 A 40 40 0 0 1 44 11"
                    stroke="url(#ringGrad3)"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 40 5 L 51 9 L 44 20 Z"
                    fill="#10b981"
                  />
                </motion.svg>

                {/* Central Glowing Icon Core */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/95 shadow-sm flex items-center justify-center border border-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={cycleIndex}
                        initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        exit={{ scale: 0.5, opacity: 0, rotate: 30 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                      >
                        <ActiveIcon
                          className="w-3 h-3 sm:w-4 sm:h-4 transition-colors"
                          style={{ color: cycleStages[cycleIndex].accentColor }}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Animated Rotating Content with Fixed Stable Footprint */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-0.5 sm:mb-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[9px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full border transition-all duration-500 ${cycleStages[cycleIndex].badgeClass}`}
                    >
                      {cycleStages[cycleIndex].badge}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400 hidden sm:inline">
                      Continuous Life Renewal
                    </span>
                  </div>

                  {/* 3 Step Dot Indicators */}
                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {cycleStages.map((stage, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCycleIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-400 ${
                          cycleIndex === idx ? 'w-4 sm:w-5' : 'w-1.5 bg-gray-300 hover:bg-gray-400'
                        }`}
                        style={cycleIndex === idx ? { backgroundColor: stage.accentColor } : {}}
                        aria-label={`Cycle step ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-h-[38px] sm:min-h-[42px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={cycleIndex}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                    >
                      <h4 className="text-[12.5px] sm:text-[14px] lg:text-[15px] font-bold text-gray-900 leading-tight truncate sm:whitespace-normal">
                        {cycleStages[cycleIndex].title}
                      </h4>
                      <p className="text-[10.5px] sm:text-[11.5px] lg:text-[12.5px] text-gray-600 leading-snug mt-0.5 line-clamp-1 sm:line-clamp-none">
                        {cycleStages[cycleIndex].desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 4. SUPPORTING PARAGRAPH */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-body text-[13.5px] sm:text-[15px] md:text-[16px] lg:text-[17px] text-[#1c181c] leading-[1.58] sm:leading-[1.65] max-w-[540px] mb-6 sm:mb-9 font-medium"
          >
            Government approved alcohol, drug, and smoking de-addiction treatment across Noida
            and Delhi NCR. Private, compassionate, and clinically structured at every step to guide
            you back to real life.
          </motion.p>

          {/* 5. PROMINENT DUAL CTAS WITH SPRING HOVER AND SHIMMER EFFECT */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 mb-7 sm:mb-11 max-w-[520px] sm:max-w-none"
          >
            {/* Primary CTA — Call Admissions */}
            <motion.a
              href={telLink}
              onClick={() => trackPhoneClick({ cta_location: 'hero_primary_call' })}
              whileHover={shouldReduceMotion ? {} : { y: -2, scale: 1.015 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="w-full sm:w-auto relative overflow-hidden group inline-flex items-center justify-between sm:justify-start gap-3 bg-gradient-to-r from-[#ba2f6c] via-[#c84e85] to-[#ba2f6c] bg-[length:200%_auto] hover:bg-right text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-[0_6px_20px_rgba(200,78,133,0.32)] transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#c84e85]/50"
            >
              {/* Shimmer light bar across button */}
              <div
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white fill-current" />
              </div>
              <div className="flex flex-col text-left pr-1">
                <span className="text-[10px] sm:text-[11px] font-medium tracking-wide uppercase text-white/90 leading-tight">
                  Call Admissions
                </span>
                <span className="text-[13px] sm:text-[14.5px] font-bold text-white tracking-tight leading-tight">
                  {SITE.phone}
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/80 group-hover:translate-x-1 transition-transform shrink-0 ml-auto sm:ml-0" />
            </motion.a>

            {/* Secondary CTA — WhatsApp Support */}
            <motion.a
              href={waLink('Hi, I need confidential help to quit addiction for a family member.')}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={shouldReduceMotion ? {} : { y: -2, scale: 1.015 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              className="w-full sm:w-auto group inline-flex items-center justify-between sm:justify-start gap-3 bg-white hover:bg-[#FDFBFC] border border-gray-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.05)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.09)] px-4 sm:px-5 py-2.5 sm:py-3 rounded-full transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#25D366]/40"
            >
              {/* WhatsApp Authentic Green Icon */}
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#25D366]/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none">
                  <path
                    fill="#25D366"
                    d="M12.004 2C6.48 2 2 6.48 2 12c0 1.94.55 3.75 1.51 5.28L2 22l4.86-1.48A9.95 9.95 0 0 0 12.004 22c5.52 0 10-4.48 10-10s-4.48-10-10-10z"
                  />
                  <path
                    fill="#ffffff"
                    d="M17.5 14.33c-.28-.14-1.65-.81-1.9-.9-.26-.1-.45-.14-.64.14-.19.28-.73.9-.9 1.09-.16.19-.33.21-.61.07-.28-.14-1.2-.44-2.28-1.41-.84-.75-1.41-1.68-1.58-1.96-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.49-.07-.14-.64-1.54-.87-2.11-.23-.55-.46-.48-.64-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34s1 2.72 1.14 2.91c.14.19 1.97 3 4.77 4.21.67.29 1.19.46 1.59.59.67.21 1.28.18 1.76.11.54-.08 1.65-.67 1.88-1.32.24-.65.24-1.2.17-1.32-.07-.12-.26-.19-.54-.33z"
                  />
                </svg>
              </div>
              <div className="flex flex-col text-left pr-1">
                <span className="text-[12.5px] sm:text-[13.5px] font-bold text-gray-900 leading-tight">
                  WhatsApp Support
                </span>
                <span className="text-[10px] sm:text-[11px] font-normal text-gray-500 leading-tight">
                  Confidential Messaging
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform shrink-0 ml-auto sm:ml-0" />
            </motion.a>
          </motion.div>

          {/* 6. TRUST & SUPPORT INDICATORS WITH HOVER ELEVATION */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-5 lg:gap-7 pt-3.5 sm:pt-4 border-t border-gray-200/60"
          >
            {/* 1. 24/7 Helpline */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              className="flex items-center gap-2 sm:gap-2.5 group cursor-default"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#fde4ee] group-hover:bg-[#fca5c6]/40 transition-colors flex items-center justify-center text-[#c84e85] shrink-0">
                <Headphones className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-gray-900 truncate">24/7</span>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium truncate">Helpline</span>
              </div>
            </motion.div>

            {/* 2. Confidential Admissions */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              className="flex items-center gap-2 sm:gap-2.5 group cursor-default"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#fde4ee] group-hover:bg-[#fca5c6]/40 transition-colors flex items-center justify-center text-[#c84e85] shrink-0">
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-gray-900 truncate">Confidential</span>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium truncate">Admissions</span>
              </div>
            </motion.div>

            {/* 3. Government Approved */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              className="flex items-center gap-2 sm:gap-2.5 group cursor-default"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#fde4ee] group-hover:bg-[#fca5c6]/40 transition-colors flex items-center justify-center text-[#c84e85] shrink-0">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-gray-900 truncate">Government</span>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium truncate">Approved</span>
              </div>
            </motion.div>

            {/* 4. More than 2,000 families */}
            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -2 }}
              className="flex items-center gap-2 sm:gap-2.5 group cursor-default"
            >
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-[#fde4ee] group-hover:bg-[#fca5c6]/40 transition-colors flex items-center justify-center text-[#c84e85] shrink-0">
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform" strokeWidth={2.2} />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="text-[11.5px] sm:text-[12.5px] lg:text-[13px] font-bold text-gray-900 truncate">2,000+ Families</span>
                <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium truncate">
                  Across North India
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
