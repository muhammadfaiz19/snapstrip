"use client";

import React from 'react';
import { useEditorStore } from '@/store/useEditorStore';
import { Button } from '@/components/ui/Button';
import { FiDownload, FiShare2, FiEdit2, FiHome } from 'react-icons/fi';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ResultPreview } from '@/components/result/ResultPreview';

export default function ResultPage() {
  const { finalImage } = useEditorStore();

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
        // Fallback: Copy to clipboard if possible or just show alert
        alert('Sharing is not supported on this browser. You can download and share manually!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white flex flex-col py-10 px-6">
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-8">
             <Link href="/" className="text-xl font-bold font-outfit text-primary">
                SnapStrip<span className="text-accent">.</span>
             </Link>
             <Link href="/">
               <Button variant="ghost" className="text-white hover:bg-white/10">
                 <FiHome className="mr-2" /> Home
               </Button>
             </Link>
          </div>

          <div className="flex-1 flex flex-col lg:flex-row gap-12 items-center justify-center">
             <ResultPreview image={finalImage} />

             {/* Actions */}
             <div className="w-full lg:w-80 space-y-4">
                <div className="mb-6">
                   <h1 className="text-3xl font-bold mb-2">Looks Amazing! ✨</h1>
                   <p className="text-neutral-400 text-sm">Your SnapStrip is ready for the world. Download it now or share it with your friends.</p>
                </div>

                <Button 
                   onClick={handleDownload}
                   className="w-full h-14 bg-white text-neutral-900 hover:bg-neutral-100"
                >
                   <FiDownload className="mr-2" /> Download PNG
                </Button>

                <Button 
                   onClick={handleShare}
                   variant="secondary"
                   className="w-full h-14"
                >
                   <FiShare2 className="mr-2" /> Share to Socials
                </Button>

                <div className="grid grid-cols-1 gap-2 pt-4">
                   <Link href="/studio">
                     <Button variant="outline" className="w-full border-neutral-700 text-white hover:bg-white/5">
                        <FiEdit2 className="mr-2" /> Edit Again
                     </Button>
                   </Link>
                </div>
             </div>
          </div>
      </div>

      <footer className="mt-10 text-center text-neutral-600 text-xs">
          Made with 💜 by SnapStrip Studio • {new Date().getFullYear()}
      </footer>
    </div>
  );
}
