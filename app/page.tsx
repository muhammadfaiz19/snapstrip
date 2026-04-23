"use client";

import React from 'react';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { CTASection } from '@/components/landing/CTASection';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navbar Minimalist */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-2xl">
          <div className="text-2xl font-bold font-outfit text-primary tracking-tight">
            SnapStrip<span className="text-accent">.</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-neutral-600 hover:text-primary transition-colors">How It Works</a>
            <a href="/studio" className="text-sm font-bold text-primary px-4 py-2 rounded-xl bg-primary/5 hover:bg-primary/10 transition-all border border-primary/10">
              Studio
            </a>
          </div>
        </div>
      </nav>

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
