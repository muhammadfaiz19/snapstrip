import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight } from 'react-icons/fi';

export const CTASection = () => {
  return (
    <section className="py-32 px-6 bg-neutral-900 overflow-hidden pb-40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[48px] p-12 sm:p-20 md:p-32 text-center text-white overflow-hidden group"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-primary/20 bg-linear-to-br from-primary via-purple-700 to-accent z-0 opacity-90 group-hover:scale-105 transition-transform duration-700" />
          
          {/* Ornaments */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/20 rounded-full -ml-40 -mb-40 blur-3xl" />

          {/* Logo Ornament — logo resmi, bg transparan biar menyatu sama gradient */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" aria-hidden="true">
            <Image src="/logo-transparent.png" alt="" width={640} height={640} className="rotate-12 opacity-[0.18]" unoptimized />
          </div>

          <div className="relative z-10 font-jakarta max-w-3xl mx-auto">
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 backdrop-blur-md shadow-lg shadow-black/10"
             >
               <Image src="/logo-transparent.png" alt="" width={28} height={28} unoptimized />
               <span className="text-sm font-extrabold tracking-[0.18em] text-white uppercase">SnapStrip</span>
             </motion.div>

             <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.2 }}
               className="text-4xl sm:text-6xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight"
             >
               Mulai Bikin <br className="hidden sm:block" /> SnapStrip Kamu<span className="text-white/50">.</span>
             </motion.h2>
             
             <motion.p 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="text-base sm:text-xl text-white/80 mb-12 font-medium"
             >
               Bergabunglah dengan ribuan orang yang telah menciptakan memori aesthetic mereka. 
               Proses kilat, hasil memuaskan!
             </motion.p>
             
             <motion.div
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.4 }}
             >
                <Link href="/studio">
                  <Button variant="secondary" size="lg" className="h-16 px-12 text-lg !bg-white !text-primary rounded-2xl shadow-3xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-1 transition-all group/btn">
                    Buka Studio Sekarang <FiArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-all" />
                  </Button>
                </Link>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
