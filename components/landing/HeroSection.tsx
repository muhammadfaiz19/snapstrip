import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background Ornaments */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/5 rounded-full border border-primary/10">
            ✨ Online Photobooth Web App
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-r from-neutral-900 via-primary to-accent">
            Create Stunning <br /> Photobooth Strips in Seconds
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Snap It. Style It. Strip It. Web app untuk membuat photostrip aesthetic langsung dari browser. Tanpa aplikasi tambahan, tanpa ribet.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/studio">
              <Button size="lg" className="px-10 h-14">
                Start Creating →
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="ghost" size="lg" className="h-14">
                Learn More
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Floating Preview Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 relative"
        >
          <div className="relative mx-auto w-full max-w-3xl aspect-video bg-white rounded-3xl shadow-2xl shadow-primary/20 border-8 border-neutral-100 overflow-hidden">
            {/* Mockup content - empty canvas/editor preview */}
            <div className="w-full h-full bg-neutral-50 flex items-center justify-center">
               <div className="flex gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-24 h-32 bg-neutral-200 rounded-lg animate-pulse" />
                  ))}
               </div>
            </div>
            {/* UI Overlays */}
            <div className="absolute top-4 left-4 right-4 h-10 flex items-center justify-between px-4 bg-white/80 backdrop-blur rounded-full border border-white/20">
               <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
               </div>
               <div className="text-[10px] font-medium text-neutral-400 uppercase tracking-widest">SnapStrip Studio</div>
               <div className="w-10 h-2 bg-neutral-100 rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
