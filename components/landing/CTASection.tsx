import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';

export const CTASection = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-linear-to-br from-primary via-primary-dark to-purple-800 rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 md:p-20 text-center text-white shadow-2xl shadow-primary/30 relative overflow-hidden"
        >
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full -ml-20 -mb-20 blur-3xl" />

          {/* Logo Background Ornament */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none -z-0 scale-150">
             <Image 
                src="/logo.webp" 
                alt="" 
                width={300} 
                height={300}
             />
          </div>

          <div className="relative z-10 font-jakarta">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Create Your SnapStrip Now</h2>
            <p className="text-base sm:text-lg md:text-xl text-white/80 mb-10 max-w-xl mx-auto">
              Siap membuat photostrip-mu sendiri? Mulai sekarang gratis langsung dari browsermu.
            </p>
            <Link href="/studio" className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto sm:px-10 h-16 text-lg bg-white text-primary border-none shadow-xl hover:bg-white/90 active:scale-95">
                Get Started →
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
