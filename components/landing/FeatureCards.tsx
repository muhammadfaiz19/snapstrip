import React from 'react';
import { motion } from 'framer-motion';
import { FiUpload, FiCamera, FiLayout, FiZap, FiDownload, FiShare2 } from 'react-icons/fi';

const features = [
  {
    icon: <FiUpload className="w-7 h-7" />,
    title: "Unggah Banyak Foto",
    description: "Drag & drop atau pilih banyak foto sekaligus dari galeri perangkatmu dengan mudah.",
    color: "from-blue-500 to-indigo-600"
  },
  {
    icon: <FiCamera className="w-7 h-7" />,
    title: "Mode Photobooth",
    description: "Ambil foto langsung dengan webcam. Rasakan getaran photobooth asli di browser.",
    color: "from-purple-500 to-pink-600"
  },
  {
    icon: <FiLayout className="w-7 h-7" />,
    title: "Bingkai Aesthetic",
    description: "Pilihan bingkai yang terus bertambah: minimalis, retro, hingga pola lucu yang unik.",
    color: "from-rose-500 to-orange-600"
  },
  {
    icon: <FiZap className="w-7 h-7" />,
    title: "Filter Profesional",
    description: "Ciptakan nuansa sinematik atau vintage dalam satu klik dengan teknologi filter modern.",
    color: "from-amber-400 to-orange-500"
  },
  {
    icon: <FiDownload className="w-7 h-7" />,
    title: "Hasil Kualitas HD",
    description: "Unduh hasil kreasimu dalam resolusi tinggi yang siap untuk dicetak atau dipajang.",
    color: "from-emerald-400 to-teal-600"
  },
  {
    icon: <FiShare2 className="w-7 h-7" />,
    title: "Siap Untuk Sosmed",
    description: "Format yang sempurna untuk dibagikan ke Instagram Story, TikTok, atau Twitter.",
    color: "from-sky-400 to-blue-500"
  }
];

export const FeatureCards = () => {
  return (
    <section id="features" className="py-32 px-6 bg-white relative overflow-hidden">
      {/* Decorative background text */}
      <div className="absolute top-40 left-0 text-[15rem] font-black text-neutral-50/50 select-none pointer-events-none -translate-x-1/2 rotate-90 uppercase tracking-tighter">
        Features
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl text-left">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="inline-block px-3 py-1 mb-4 text-[10px] font-black uppercase tracking-widest text-accent bg-accent/5 rounded-lg"
             >
               Kenapa SnapStrip?
             </motion.div>
             <h2 className="text-4xl sm:text-5xl font-black text-neutral-900 leading-tight">
               Fitur Lengkap Untuk <br /> <span className="text-primary italic">Kreativitas Tanpa Batas</span>
             </h2>
          </div>
          <p className="text-neutral-500 max-w-sm text-sm sm:text-base font-medium">
             Setiap alat dirancang untuk memberikan pengalaman kreasi yang menyenangkan dan hasil yang memuaskan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 rounded-[32px] bg-neutral-50 border border-neutral-100 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 relative overflow-hidden">
                {/* Accent line on hover */}
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-linear-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
                
                <div className={`mb-8 w-16 h-16 rounded-2xl bg-linear-to-br ${feature.color} text-white flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-xl font-black text-neutral-900 mb-4 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm font-medium">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
