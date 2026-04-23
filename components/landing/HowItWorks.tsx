import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Unggah atau Ambil Foto",
    description: "Unggah foto dari galeri atau gunakan kamera webcam."
  },
  {
    number: "02",
    title: "Pilih Filter & Bingkai",
    description: "Poles fotomu dengan filter aesthetic dan frame pilihan."
  },
  {
    number: "03",
    title: "Unduh & Bagikan",
    description: "Simpan SnapStrip-mu dan bagikan ke media sosial!"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 sm:mb-20 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Cara Kerja SnapStrip</h2>
          <p className="text-sm sm:text-base text-neutral-600">Hanya butuh 3 langkah mudah untuk hasil professional.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] bg-linear-to-r from-primary/20 via-accent/20 to-primary/20 -z-10" />
          
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative text-center flex flex-col items-center"
            >
              {/* Vertical Connector (Mobile) */}
              {index < steps.length - 1 && (
                <div className="md:hidden absolute top-16 bottom-[-48px] w-0.5 bg-linear-to-b from-primary/20 to-transparent left-1/2 -translate-x-1/2 -z-10" />
              )}

              <div className="w-16 h-16 bg-white border-4 border-primary/10 rounded-2xl flex items-center justify-center text-2xl font-bold text-primary mb-6 shadow-xl shadow-primary/5">
                {step.number}
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-neutral-500 text-sm sm:text-base max-w-[240px] md:max-w-none">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
