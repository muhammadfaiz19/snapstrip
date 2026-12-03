"use client";

import React, { useEffect, useState } from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiDownload, FiShare2, FiEdit2, FiHome, FiCheck, FiInstagram, FiGithub, FiGlobe } from 'react-icons/fi';
import { SiTiktok } from 'react-icons/si';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ResultPreview } from '@/components/result/ResultPreview';
import { TreatPrompt } from '@/components/treat/TreatPrompt';
import Image from 'next/image';

export default function ResultPage() {
  const { finalImage } = useEditorStore();
  const [showCelebration, setShowCelebration] = useState(false);
  const [showTreat, setShowTreat] = useState(false);

  useEffect(() => {
    // Show celebration effect after a short delay
    const timer = setTimeout(() => setShowCelebration(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    if (finalImage) {
      const link = document.createElement('a');
      link.download = `SnapStrip-${new Date().getTime()}.png`;
      link.href = finalImage;
      link.click();
      // Peak moment: strip baru ke-save -> tawarin traktir
      setShowTreat(true);
    }
  };

  const handleShare = async () => {
    if (!finalImage) return;
    
    try {
      const response = await fetch(finalImage);
      const blob = await response.blob();
      const file = new File([blob], 'snapstrip.png', { type: 'image/png' });
      
      if (navigator.share) {
        await navigator.share({
          title: 'Lihat SnapStrip-ku!',
          text: 'Aku baru saja membuat foto strip aesthetic dengan SnapStrip!',
          files: [file],
        });
        // Peak moment: strip baru dibagikan -> tawarin traktir
        setShowTreat(true);
      } else {
        alert('Berbagi tidak didukung di browser ini. Silakan unduh dan bagikan secara manual!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col relative overflow-hidden font-jakarta">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.08),transparent_70%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-neutral-200 to-transparent" />

      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col py-8 px-6 relative z-10">
          <header className="flex items-center justify-between mb-16">
             <Link href="/" className="flex items-center gap-3">
                <Image 
                  src="/logo.png" 
                  alt="SnapStrip Logo" 
                  width={34} 
                  height={34} 
                  className="rounded-xl shadow-xl"
                  unoptimized
                />
                <span className="text-2xl font-black tracking-tighter">SnapStrip<span className="text-primary">.</span></span>
             </Link>
             <Link href="/">
               <Button variant="ghost" className="hover:bg-neutral-100 rounded-2xl h-12 px-6">
                 <FiHome className="mr-2" /> Beranda
               </Button>
             </Link>
          </header>

          <main className="flex-1 flex flex-col lg:flex-row gap-16 lg:gap-24 items-center justify-center">
             {/* Left side: The Strip */}
             <div className="relative group">
                <AnimatePresence>
                   {showCelebration && (
                     <>
                        <motion.div 
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="absolute -top-12 -left-12 text-6xl pointer-events-none z-0"
                        >
                          ✨
                        </motion.div>
                        <motion.div 
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="absolute -bottom-8 -right-8 text-5xl pointer-events-none z-0"
                        >
                          💖
                        </motion.div>
                     </>
                   )}
                </AnimatePresence>

                <motion.div 
                  initial={{ opacity: 0, y: 40, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ type: "spring", damping: 20, stiffness: 100 }}
                  className="relative z-10"
                >
                   <div className="p-4 sm:p-6 bg-white rounded-[40px] shadow-[0_32px_80px_rgba(0,0,0,0.1)] border border-neutral-100 ring-1 ring-black/[0.02]">
                      <ResultPreview image={finalImage} />
                   </div>
                </motion.div>
                
                {/* Visual Depth Ornament */}
                <div className="absolute inset-0 bg-primary/5 rounded-[40px] blur-3xl -z-10 translate-y-12 scale-90" />
             </div>

             {/* Right side: Actions */}
             <div className="w-full lg:w-96 text-center lg:text-left flex flex-col">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                   <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-[10px] font-black uppercase tracking-widest text-green-600 bg-green-50 rounded-lg border border-green-100">
                      <FiCheck className="w-3 h-3" /> Berhasil Dibuat
                   </div>
                   <h1 className="text-4xl sm:text-5xl font-black mb-6 leading-tight tracking-tight">Keren Banget! ✨</h1>
                   <p className="text-neutral-500 text-base sm:text-lg mb-10 font-medium leading-relaxed">
                     SnapStrip kamu sudah siap. Unduh sekarang untuk disimpan atau langsung bagikan ke medsos biar makin hits!
                   </p>
                </motion.div>

                <div className="space-y-4">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <Button 
                       onClick={handleDownload}
                       className="w-full h-16 bg-primary text-white hover:bg-primary-dark font-bold rounded-2xl shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-all flex items-center justify-center gap-3 text-lg"
                    >
                       <FiDownload className="w-5 h-5" /> Simpan Ke Galeri
                    </Button>
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                    <Button 
                       onClick={handleShare}
                       variant="secondary"
                       className="w-full h-16 font-bold rounded-2xl shadow-xl shadow-accent/10 flex items-center justify-center gap-3 text-lg"
                    >
                       <FiShare2 className="w-5 h-5" /> Bagikan ke Medsos
                    </Button>
                  </motion.div>
                </div>

                {/* Peak-moment ask: muncul setelah download/share */}
                <TreatPrompt isOpen={showTreat} />

                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.7 }}
                  className="pt-10 border-t border-neutral-100 mt-10"
                >
                   <Link href="/studio">
                     <button className="w-full text-neutral-400 hover:text-primary font-bold flex items-center justify-center gap-2 transition-colors py-2 group">
                        <FiEdit2 className="w-4 h-4 group-hover:-rotate-12 transition-transform" /> Edit Lagi
                     </button>
                   </Link>
                </motion.div>
             </div>
          </main>
      </div>

      <footer className="mt-auto py-10 flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/empaiss_" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors"><FiInstagram className="w-5 h-5" /></a>
            <a href="https://www.tiktok.com/@empaisssssss" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors"><SiTiktok className="w-5 h-5" /></a>
            <a href="https://github.com/muhammadfaiz19" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors"><FiGithub className="w-5 h-5" /></a>
            <a href="https://empaiss.my.id/" target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition-colors"><FiGlobe className="w-5 h-5" /></a>
          </div>
          <p className="text-neutral-600 text-[10px] uppercase tracking-[0.3em] font-black">
            © {new Date().getFullYear()} SNAPSTRIP • BY <a href="https://empaiss.my.id/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-all">@EMPAISS</a>
          </p>
      </footer>
    </div>
  );
}
