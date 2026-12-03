"use client";

import React, { useState } from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { MarqueeTicker } from '@/components/landing/MarqueeTicker';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { Testimonials } from '@/components/landing/Testimonials';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { CTASection } from '@/components/landing/CTASection';
import { FAQ } from '@/components/landing/FAQ';
import { TreatSection } from '@/components/landing/TreatSection';
import { NudgeFooter } from '@/components/landing/NudgeFooter';
import { DotGrid } from '@/components/landing/DotGrid';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { FiInstagram, FiGithub, FiGlobe } from 'react-icons/fi';
import { SiTiktok } from 'react-icons/si';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Fitur', href: '#features' },
    { name: 'Cara Kerja', href: '#how-it-works' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Traktir', href: '#traktir' },
  ];

  return (
    <main className="min-h-screen">
      {/* Navbar Minimalist */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4 rounded-[24px] bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.05)] pointer-events-auto transition-all">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.png" 
              alt="SnapStrip Logo" 
              width={34} 
              height={34} 
              className="rounded-xl shadow-lg ring-1 ring-black/5"
              unoptimized
              priority
            />
            <div className="text-2xl font-black font-jakarta text-neutral-900 tracking-tighter">
              SnapStrip<span className="text-primary">.</span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold text-neutral-500 hover:text-primary transition-colors tracking-tight uppercase"
              >
                {link.name}
              </a>
            ))}
            <Link href="/studio">
              <Button className="px-8 h-12 rounded-xl shadow-xl shadow-primary/20">
                Luncurkan Studio
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-3 text-neutral-600 bg-neutral-50 rounded-xl hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(true)}
          >
            <FiMenu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm md:hidden"
            />
            {/* Content */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[280px] bg-white shadow-2xl p-8 md:hidden"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <Image 
                    src="/logo.png" 
                    alt="SnapStrip Logo" 
                    width={32} 
                    height={32} 
                    className="rounded-lg shadow-sm"
                  />
                  <div className="text-xl font-bold font-jakarta text-primary">
                    SnapStrip<span className="text-accent">.</span>
                  </div>
                </div>
                <button onClick={() => setIsMenuOpen(false)} className="p-2 text-neutral-400">
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium text-neutral-600 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="/studio" 
                  className="mt-4 text-center text-lg font-bold text-white bg-primary px-6 py-3 rounded-2xl shadow-lg shadow-primary/20"
                >
                  Buka Studio
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <HeroSection />

      <MarqueeTicker />

      <div id="features">
        <FeatureCards />
      </div>

      <Testimonials />

      <div className="relative -mt-10 rounded-t-[60px] overflow-hidden bg-neutral-50">
        {/* Tint gradien brand (ungu→pink) halus biar nyambung sama section lain */}
        <div className="absolute inset-0 z-0 bg-linear-to-b from-primary/5 via-transparent to-accent/5 pointer-events-none" />

        {/* Satu background pattern yang menyambung untuk HowItWorks + CTA */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <DotGrid
            dotColor="#7C3AED"
            backgroundOpacity={0.08}
            maxOpacity={0.35}
            spacing={48}
            proximityRadius={170}
          />
        </div>

        <div className="relative z-10">
          <div id="how-it-works">
            <HowItWorks />
          </div>

          <CTASection />
        </div>
      </div>

      <FAQ />

      <TreatSection />

      <footer className="bg-neutral-50 pt-8 pb-10 px-6 overflow-hidden">
        {/* Interactive wordmark - decorations nudge away from the cursor */}
        <div className="max-w-6xl mx-auto">
          <NudgeFooter wordmark="SnapStrip" color="#7C3AED" />
        </div>

        {/* Bottom bar */}
        <div className="max-w-6xl mx-auto mt-10 pt-8 border-t border-neutral-200/70 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-neutral-400 text-sm font-medium text-center md:text-left max-w-sm">
            Platform bikin photostrip aesthetic paling gampang. Built by{' '}
            <a href="https://empaiss.my.id/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline hover:text-primary-dark transition-all">Muhammad Faiz</a>.
          </p>

          <div className="flex flex-col items-center md:items-end gap-5">
             <div className="flex items-center gap-4">
                <a href="https://www.instagram.com/empaiss_" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-primary transition-all hover:scale-110">
                   <FiInstagram className="w-5 h-5" />
                </a>
                <a href="https://www.tiktok.com/@empaisssssss" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-primary transition-all hover:scale-110">
                   <SiTiktok className="w-5 h-5" />
                </a>
                <a href="https://github.com/muhammadfaiz19" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-primary transition-all hover:scale-110">
                   <FiGithub className="w-5 h-5" />
                </a>
                <a href="https://empaiss.my.id/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white shadow-sm border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-primary transition-all hover:scale-110">
                   <FiGlobe className="w-5 h-5" />
                </a>
             </div>
             <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-300">
               © {new Date().getFullYear()} SNAPSTRIP STUDIO • BY @EMPAISS
             </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
