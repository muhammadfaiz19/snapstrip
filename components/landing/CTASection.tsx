import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowRight, FiChevronRight, FiUpload, FiSliders, FiDownload } from 'react-icons/fi';
import { DotGrid } from '@/components/landing/DotGrid';

const miniSteps = [
  { label: 'Unggah', icon: <FiUpload className="w-3.5 h-3.5" /> },
  { label: 'Style', icon: <FiSliders className="w-3.5 h-3.5" /> },
  { label: 'Unduh', icon: <FiDownload className="w-3.5 h-3.5" /> },
];

export const CTASection = () => {
  return (
    <section className="py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[48px] px-6 py-20 sm:px-16 sm:py-24 md:px-24 md:py-28 text-center text-white overflow-hidden group shadow-2xl shadow-primary/30"
        >
          {/* Vibrant brand gradient - satu momen berani biar eye-catching */}
          <div className="absolute inset-0 z-0 bg-linear-to-br from-primary via-purple-600 to-accent group-hover:scale-105 transition-transform duration-700" />

          {/* Interactive dot grid (putih) - brightens near the cursor */}
          <DotGrid dotColor="#FFFFFF" backgroundOpacity={0.12} maxOpacity={0.6} spacing={44} proximityRadius={150} className="z-0" />

          {/* Ornaments */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-40 -mt-40 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full -ml-40 -mb-40 blur-3xl pointer-events-none" />

          {/* Logo Ornament */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0" aria-hidden="true">
            <Image src="/logo-transparent.png" alt="" width={640} height={640} className="rotate-12 opacity-[0.12]" unoptimized />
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
              className="text-4xl sm:text-6xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tight drop-shadow-sm"
            >
              Mulai Bikin <br className="hidden sm:block" /> SnapStrip Kamu<span className="text-white/60">.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-xl text-white/85 mb-8 font-medium"
            >
              Bergabunglah dengan ribuan orang yang telah menciptakan memori aesthetic mereka.
              Proses kilat, hasil memuaskan!
            </motion.p>

            {/* Mini step recap - nyambungin ke section "3 Langkah Mudah" */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mb-12 flex items-center justify-center gap-2 sm:gap-3 flex-wrap"
            >
              {miniSteps.map((step, i) => (
                <React.Fragment key={step.label}>
                  <div className="flex items-center gap-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md px-3.5 py-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-primary">
                      {step.icon}
                    </span>
                    <span className="text-[11px] sm:text-xs font-black text-white uppercase tracking-[0.14em]">
                      {step.label}
                    </span>
                  </div>
                  {i < miniSteps.length - 1 && (
                    <FiChevronRight className="text-white/60 w-4 h-4 shrink-0" />
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link href="/studio">
                <Button variant="secondary" size="lg" className="h-16 px-12 text-lg !bg-white !text-primary rounded-2xl shadow-xl shadow-black/10 hover:shadow-black/20 hover:-translate-y-1 transition-all group/btn">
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