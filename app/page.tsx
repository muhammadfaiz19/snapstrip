"use client";

import React, { useState } from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { CTASection } from '@/components/landing/CTASection';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Fitur', href: '#features' },
    { name: 'Cara Kerja', href: '#how-it-works' },
  ];

  return (
    <main className="min-h-screen">
      {/* Navbar Minimalist */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4 rounded-[24px] bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.05)] pointer-events-auto transition-all">
          <div className="flex items-center gap-3">
            <Image 
              src="/logo.webp" 
              alt="SnapStrip Logo" 
              width={34} 
              height={34} 
              className="rounded-xl shadow-lg ring-1 ring-black/5"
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
                    src="/logo.webp" 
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
      
      <div id="features">
        <FeatureCards />
      </div>

      <div id="how-it-works">
        <HowItWorks />
      </div>

      <CTASection />

      <footer className="py-12 border-t border-neutral-100 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Image 
            src="/logo.webp" 
            alt="SnapStrip Logo" 
            width={28} 
            height={28} 
            className="opacity-80"
          />
          <div className="text-2xl font-bold font-jakarta text-primary tracking-tight">
             SnapStrip<span className="text-accent">.</span>
          </div>
        </div>
        <p className="text-neutral-400 text-sm">
          Dibuat dengan 💜 untuk Gen Z. © {new Date().getFullYear()} SnapStrip.
        </p>
      </footer>
    </main>
  );
}
