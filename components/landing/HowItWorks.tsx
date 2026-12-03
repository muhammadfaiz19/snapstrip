import React from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiSliders, FiDownload } from 'react-icons/fi';
import { StepProgress, type StepProgressItem } from '@/components/landing/StepProgress';

const steps: StepProgressItem[] = [
  {
    number: '01',
    title: 'Unggah atau Ambil Foto',
    description: 'Pilih dari galeri atau pakai kamera webcam untuk sensasi booth asli.',
    icon: <FiUpload />,
  },
  {
    number: '02',
    title: 'Pilih Filter & Bingkai',
    description: 'Dekorasi strip fotomu dengan filter profesional dan bingkai lucu.',
    icon: <FiSliders />,
  },
  {
    number: '03',
    title: 'Unduh & Bagikan',
    description: 'Simpan hasil kreasimu dalam kualitas tinggi lalu pamerkan ke medsos.',
    icon: <FiDownload />,
  },
];

export const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="py-32 px-6 relative overflow-hidden"
    >
      {/* Ambient glows lembut - pattern & warna dasar dari wrapper di page */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -right-32 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 mb-6 text-[11px] font-black uppercase tracking-[0.2em] text-accent bg-accent/10 rounded-full border border-accent/20"
          >
            Hanya 3 Langkah Mudah
          </motion.div>
          <h2 className="text-4xl sm:text-6xl font-black mb-6 font-jakarta text-neutral-900">
            Cara Kerja SnapStrip<span className="text-primary">.</span>
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto text-sm sm:text-lg font-medium">
            Proses pembuatan yang intuitif untuk hasil yang instan dan profesional.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <StepProgress
            steps={steps}
            baseColor="#E5E5E5"
            progressColor="#7C3AED"
            nodeBackground="#FFFFFF"
            nodeStrokeColor="#E5E5E5"
            activeBackgroundColor="#7C3AED"
            activeStrokeColor="#7C3AED"
            idleColor="#7C3AED"
            numberColor="#EC4899"
            titleColor="#171717"
            descriptionColor="#525252"
            nodeSize={64}
            nodeRadius={20}
            shadow="0 8px 24px rgba(124,58,237,0.15)"
          />
        </motion.div>
      </div>
    </section>
  );
};