import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import Image from 'next/image';
import { 
  FiArrowRight, FiSmile, FiCamera, FiGrid, 
  FiType, FiImage, FiEdit3, FiUpload 
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi2';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 pb-20 px-6">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.05),transparent_50%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-neutral-100 to-transparent" />
      
      {/* Animated Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[15%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
          x: [0, -50, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" 
      />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-[11px] font-black uppercase tracking-[0.2em] text-primary bg-primary/5 rounded-full border border-primary/10 shadow-sm backdrop-blur-sm"
          >
            <HiSparkles className="w-3.5 h-3.5" />
            Online Photobooth Web App
          </motion.div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05] font-jakarta">
            <span className="block text-neutral-900">Bikin Foto Strip</span>
            <span className="block bg-clip-text text-transparent bg-linear-to-r from-primary via-purple-600 to-accent animate-gradient">
               Aesthetic Sekejap<span className="text-accent">.</span>
            </span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-neutral-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            Ubah momen serumu menjadi memori aesthetic berkualitas studio. 
            Tanpa aplikasi, langsung dari browser, <span className="text-neutral-900 underline decoration-primary/30 decoration-4">gratis selamanya.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link href="/studio" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:px-12 h-16 text-lg rounded-2xl shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                Mulai Berkreasi <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="#features" className="w-full sm:w-auto">
              <button className="w-full sm:px-10 h-16 text-neutral-500 font-bold hover:text-primary transition-all flex items-center justify-center gap-2">
                Pelajari Fitur
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Hero Illustration / Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-24 relative max-w-5xl mx-auto"
        >
          {/* Floating UI Elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -left-4 sm:left-4 z-30 bg-white p-4 rounded-3xl shadow-2xl border border-neutral-100 hidden sm:block"
          >
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                   <FiSmile className="w-6 h-6" />
                </div>
                <div className="text-left">
                   <p className="text-[10px] font-black uppercase text-neutral-400">Status</p>
                   <p className="text-xs font-bold text-neutral-800">Cakep Parah! ✨</p>
                </div>
             </div>
          </motion.div>

          <div className="relative group">
            {/* Glow */}
            <div className="absolute inset-0 bg-linear-to-r from-primary/20 to-accent/20 rounded-[40px] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
            
            {/* Main Window */}
            <div className="relative glass-premium border-[8px] sm:border-[12px] border-white/80 rounded-[32px] sm:rounded-[48px] shadow-2xl overflow-hidden aspect-[16/9] sm:aspect-video bg-neutral-900/5">
               
               {/* Browser UI Top Bar */}
               <div className="absolute top-0 inset-x-0 h-12 bg-white/80 backdrop-blur-md border-b border-neutral-100 flex items-center justify-between px-6 z-20">
                  <div className="flex gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-400/40" />
                     <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                     <div className="w-3 h-3 rounded-full bg-green-400/40" />
                  </div>
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest hidden sm:block">snapstrip.studio/studio</div>
                  <div className="w-12 h-6 bg-primary/10 rounded-full" />
               </div>

               {/* Studio Interface Mockup */}
               <div className="absolute inset-0 pt-12 flex">
                  {/* Left Sidebar Mockup */}
                  <div className="w-14 sm:w-20 bg-white border-r border-neutral-100 flex flex-col items-center py-6 gap-6 z-10">
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/20"><FiUpload /></div>
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-neutral-50 text-neutral-400 flex items-center justify-center"><FiCamera /></div>
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-neutral-50 text-neutral-400 flex items-center justify-center"><FiEdit3 /></div>
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-neutral-50 text-neutral-400 flex items-center justify-center"><FiGrid /></div>
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-neutral-50 text-neutral-400 flex items-center justify-center"><FiType /></div>
                     <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-neutral-50 text-neutral-400 flex items-center justify-center"><FiSmile /></div>
                  </div>

                  {/* Sidebar Detail (Desktop only) */}
                  <div className="hidden lg:flex w-64 bg-neutral-50/50 border-r border-neutral-100 flex-col p-6 gap-6">
                     <div className="h-4 w-24 bg-neutral-200 rounded-full opacity-50" />
                     <div className="grid grid-cols-2 gap-3">
                        {[1,2,3,4].map(i => (
                          <div key={i} className="aspect-square bg-white rounded-xl shadow-sm border border-neutral-100 flex items-center justify-center text-neutral-200"><FiImage /></div>
                        ))}
                     </div>
                  </div>

                  {/* Main Canvas Area */}
                  <div className="flex-1 bg-neutral-100/50 relative flex items-center justify-center overflow-hidden">
                     {/* The Photostrip */}
                     <motion.div 
                        animate={{ rotate: [-1, 1, -1] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="w-24 sm:w-40 lg:w-48 bg-white shadow-2xl p-2 sm:p-4 flex flex-col gap-2 sm:gap-3 ring-1 ring-black/5"
                     >
                        {[1,2,3,4].map(i => (
                          <div key={i} className="aspect-[3/2] bg-neutral-100 rounded-sm relative overflow-hidden group/img">
                             <div className="absolute inset-0 bg-linear-to-br from-neutral-200 to-neutral-50 animate-pulse" />
                             {i === 1 && <div className="absolute inset-0 bg-primary/10 flex items-center justify-center"><FiSmile className="text-primary w-8 h-8 opacity-20" /></div>}
                          </div>
                        ))}
                        <div className="h-4 sm:h-8 flex items-center justify-center">
                           <div className="w-12 sm:w-20 h-1 sm:h-2 bg-neutral-100 rounded-full" />
                        </div>
                     </motion.div>

                     {/* Floating Stickers */}
                     <motion.div 
                        animate={{ y: [0, -10, 0], rotate: [0, 10, 0] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute top-1/4 right-1/4 text-4xl sm:text-6xl drop-shadow-xl"
                     >
                        🌈
                     </motion.div>
                     <motion.div 
                        animate={{ y: [0, 10, 0], rotate: [0, -15, 0] }}
                        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                        className="absolute bottom-1/3 left-1/3 text-4xl sm:text-5xl drop-shadow-xl"
                     >
                        ✨
                     </motion.div>
                  </div>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
