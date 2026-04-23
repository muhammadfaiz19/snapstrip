import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Unggah atau Ambil Foto",
    description: "Pilih foto favoritmu dari galeri atau gunakan kamera webcam untuk sensasi booth asli."
  },
  {
    number: "02",
    title: "Pilih Filter & Bingkai",
    description: "Dekorasi strip fotomu dengan berbagai pilihan filter profesional dan bingkai yang lucu."
  },
  {
    number: "03",
    title: "Unduh & Bagikan",
    description: "Simpan hasil kreasimu dalam kualitas tinggi dan pamerkan ke seluruh dunia lewat medsos."
  }
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-32 px-6 relative bg-neutral-900 text-white overflow-hidden rounded-t-[60px] -mt-10">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#fff 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }} />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <div className="mb-24">
           <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             className="inline-block px-4 py-2 mb-6 text-[11px] font-black uppercase tracking-[0.2em] text-accent bg-accent/10 rounded-full border border-accent/20"
           >
             Hanya 3 Langkah Mudah
           </motion.div>
           <h2 className="text-4xl sm:text-6xl font-black mb-6 font-jakarta">Cara Kerja SnapStrip<span className="text-primary">.</span></h2>
           <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-lg">Proses pembuatan yang intuitif untuk hasil yang instan dan profesional.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-linear-to-r from-primary/50 to-accent/50 opacity-20" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative flex flex-col items-center group"
            >
              <div className="w-20 h-20 bg-neutral-800 border-4 border-neutral-700 group-hover:border-primary/50 rounded-3xl flex items-center justify-center text-3xl font-black text-white mb-8 shadow-2xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                {step.number}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-[280px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
