import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { FiUpload, FiCamera, FiLayout, FiZap, FiDownload, FiShare2 } from 'react-icons/fi';

const features = [
  {
    icon: <FiUpload className="w-8 h-8 text-primary" />,
    title: "Unggah Banyak Foto",
    description: "Drag & drop atau pilih banyak foto sekaligus dari perangkatmu."
  },
  {
    icon: <FiCamera className="w-8 h-8 text-accent" />,
    title: "Mode Kamera Photobooth",
    description: "Foto langsung dari webcam dengan pengalaman seperti photobooth asli."
  },
  {
    icon: <FiLayout className="w-8 h-8 text-primary" />,
    title: "Bingkai Aesthetic",
    description: "Pilih frame cantik: polaroid, vintage, kawaii, dan banyak lagi."
  },
  {
    icon: <FiZap className="w-8 h-8 text-accent" />,
    title: "Filter Profesional",
    description: "Filter sinematik, vintage, dreamy glow, dan efek aesthetic lainnya."
  },
  {
    icon: <FiDownload className="w-8 h-8 text-primary" />,
    title: "Unduhan Kualitas HD",
    description: "Download hasil dalam kualitas tinggi, siap cetak atau dibagikan."
  },
  {
    icon: <FiShare2 className="w-8 h-8 text-accent" />,
    title: "Berbagi ke Sosial Media",
    description: "Langsung share kreasi SnapStrip-mu ke Instagram, Twitter, dan TikTok."
  }
];

export const FeatureCards = () => {
  return (
    <section id="features" className="py-24 px-6 bg-neutral-100/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Fitur Lengkap untuk Kreativitasmu</h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto">Semua yang kamu butuhkan untuk membuat photostrip yang viral dan aesthetic dalam hitungan detik.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full group hover:border-primary/20 transition-colors">
                <div className="mb-6 p-4 bg-white rounded-2xl shadow-sm border border-neutral-100 w-fit group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
