"use client";

import React, { useState } from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { CTASection } from '@/components/landing/CTASection';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
  ];

  return (
    <main className="min-h-screen">
      {/* Navbar Minimalist */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
          <div className="text-2xl font-bold font-outfit text-primary tracking-tight">
            SnapStrip<span className="text-accent">.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="/studio" className="text-sm font-bold text-primary px-4 py-2 rounded-xl bg-primary/5 hover:bg-primary/10 transition-all border border-primary/10">
              Studio
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-neutral-600 hover:text-primary transition-colors"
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
                <div className="text-xl font-bold font-outfit text-primary">
                  SnapStrip<span className="text-accent">.</span>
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
                  Go to Studio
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
        <div className="text-2xl font-bold font-outfit text-primary tracking-tight mb-4">
           SnapStrip<span className="text-accent">.</span>
        </div>
        <p className="text-neutral-400 text-sm">
          Made with 💜 for Gen Z. © {new Date().getFullYear()} SnapStrip.
        </p>
      </footer>
    </main>
  );
}
