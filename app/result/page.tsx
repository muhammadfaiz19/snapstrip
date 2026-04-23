"use client";

import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiDownload, FiShare2, FiEdit2, FiHome } from 'react-icons/fi';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ResultPreview } from '@/components/result/ResultPreview';
import Image from 'next/image';

export default function ResultPage() {
  const { finalImage, selectedImages } = useEditorStore();

  const handleDownload = () => {
    if (finalImage) {
      const link = document.createElement('a');
      link.download = `SnapStrip-${new Date().getTime()}.png`;
      link.href = finalImage;
      link.click();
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
          title: 'Check out my SnapStrip!',
          text: 'I just created this aesthetic photostrip with SnapStrip!',
          files: [file],
        });
      } else {
        alert('Sharing is not supported on this browser. You can download and share manually!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
          <header className="flex items-center justify-between mb-8 sm:mb-12">
             <Link href="/" className="flex items-center gap-2 text-xl font-bold font-jakarta text-primary">
                <Image 
                  src="/logo.webp" 
                  alt="SnapStrip Logo" 
                  width={24} 
                  height={24} 
                  className="rounded-md"
                />
                <span>SnapStrip<span className="text-accent">.</span></span>
             </Link>
             <Link href="/">
               <Button variant="ghost" className="text-white hover:bg-white/10 h-10 px-4 rounded-xl">
                 <FiHome className="mr-2" /> Home
               </Button>
             </Link>
          </header>

          <main className="flex-1 flex flex-col lg:flex-row gap-10 sm:gap-16 items-center justify-center">
             <div className="w-full max-w-[280px] sm:max-w-sm md:max-w-md lg:flex-1 flex justify-center">
                <ResultPreview image={finalImage} />
             </div>

             {/* Actions */}
             <div className="w-full lg:w-80 space-y-4">
                <div className="mb-8 text-center lg:text-left font-jakarta">
                   <motion.h1 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="text-3xl sm:text-4xl font-bold mb-3"
                   >
                     Looks Amazing! ✨
                   </motion.h1>
                   <p className="text-neutral-400 text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">
                     Your SnapStrip is ready for the world. Download it now or share it with your friends.
                   </p>
                </div>

                <div className="space-y-3">
                  <Button 
                     onClick={handleDownload}
                     className="w-full h-14 bg-white text-neutral-900 hover:bg-neutral-100 font-bold rounded-2xl"
                  >
                     <FiDownload className="mr-2" /> Download PNG
                  </Button>

                  <Button 
                     onClick={handleShare}
                     variant="secondary"
                     className="w-full h-14 font-bold rounded-2xl"
                  >
                     <FiShare2 className="mr-2" /> Share to Socials
                  </Button>
                </div>

                <div className="pt-6 border-t border-white/10 mt-6">
                   <Link href="/studio">
                     <Button variant="ghost" className="w-full text-neutral-400 hover:text-white hover:bg-white/5 h-12 rounded-xl">
                        <FiEdit2 className="mr-2" /> Edit Again
                     </Button>
                   </Link>
                </div>
             </div>
          </main>
      </div>

      <footer className="mt-12 text-center text-neutral-600 text-[10px] uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} SnapStrip Studio • Quality Aesthetic Photobooth
      </footer>
    </div>
  );
}
