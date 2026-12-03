import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { 
  FiArrowRight, FiArrowLeft, FiSmile, FiCamera, FiCheck, 
  FiClock, FiX, FiImage, FiUpload, FiGrid, FiEdit3, FiType
} from 'react-icons/fi';
import { ClayTag } from './CTASection';
import { PAPER, liftedCorner, paperEdges, paperSurface, pinAnchor, pushPinParts } from './stickynote';

const ease = [0.22, 1, 0.36, 1] as const;

/** Papan felt - sama dgn section Testimonials & CTA (#F3EFFF + titik ungu). */
const FELT_BOARD: React.CSSProperties = {
  boxSizing: 'border-box',
  border: '1px solid rgba(124,58,237,0.14)',
  backgroundColor: '#F3EFFF',
  backgroundImage: 'radial-gradient(rgba(124,58,237,0.16) 1px, transparent 1.3px)',
  backgroundSize: '13px 13px',
  boxShadow:
    'inset 0 2px 0 rgba(255,255,255,0.9), inset 0 -40px 70px -60px rgba(91,33,182,0.6), 0 30px 60px -45px rgba(91,33,182,0.4)',
};

export const HeroSection = () => {
  const reduced = useReducedMotion();
  const calm = !!reduced;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-36 pb-20 px-6">
      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.05),transparent_50%)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-neutral-100 to-transparent" />
      
      {/* Ambient glow - pola sama dgn section FeatureCards/CTA (statis, blur besar) */}
      <div className="absolute top-[10%] left-[15%] w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          initial={calm ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          <motion.div
            initial={calm ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, ease }}
            className="mb-8"
          >
            {/* Tag clay - pola sama dgn tag section CTA */}
            <ClayTag spec={{ text: 'Online Photobooth Web App', color: '#7C3AED', rotate: -2 }} />
          </motion.div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05] font-jakarta">
            <span className="block text-neutral-900">Bikin Foto Strip</span>
            <span className="block italic bg-clip-text text-transparent bg-linear-to-r from-primary via-purple-600 to-accent animate-gradient">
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
        {/* Preview - mockup studio dipin di papan felt, bahasa visual sama dgn CTA/testimoni */}
        <motion.div
          initial={calm ? false : { opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.4 }}
          className="mt-24 relative max-w-5xl mx-auto"
        >
          {/* Note Status - sticky note dipin di sudut papan */}
          <motion.div
            initial={calm ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.55 }}
            className="absolute -top-12 -left-4 sm:left-4 z-30 hidden sm:block"
            style={{ width: 176 }}
          >
            <div style={{ position: 'relative', transform: 'rotate(-5deg)' }}>
              <span aria-hidden style={liftedCorner('left', 55, false)} />
              <span aria-hidden style={liftedCorner('right', 55, false)} />
              <div
                style={{
                  borderRadius: 16,
                  padding: '20px 14px 14px',
                  ...paperSurface('#FFE98A', PAPER),
                  boxShadow: paperEdges(55, false),
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 flex items-center justify-center text-neutral-900"
                    style={{
                      borderRadius: '42% 58% 55% 45% / 52% 44% 56% 48%',
                      background:
                        'radial-gradient(circle at 34% 28%, rgba(255,255,255,0.85) 0%, transparent 55%), rgba(255,255,255,0.4)',
                      boxShadow:
                        '0 6px 12px rgba(0,0,0,0.14), inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -3px 6px rgba(0,0,0,0.1)',
                    }}
                  >
                    <FiSmile className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase text-neutral-500/70">Status</p>
                    <p className="text-xs font-bold text-neutral-900">Cakep Parah! ✨</p>
                  </div>
                </div>
              </div>
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: pinAnchor(),
                  width: 0,
                  height: 0,
                  pointerEvents: 'none',
                }}
              >
                {pushPinParts('#EC4899').map((part, k) => (
                  <span key={k} style={part} />
                ))}
              </span>
            </div>
          </motion.div>

          {/* Note mini strip - produk photostrip tetap kelihatan */}
          <motion.div
            initial={calm ? false : { opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.68 }}
            className="absolute -bottom-10 -left-3 sm:-left-8 z-30 hidden sm:block"
            style={{ width: 194 }}
          >
            <div style={{ position: 'relative', transform: 'rotate(4deg)' }}>
              <span aria-hidden style={liftedCorner('left', 55, false)} />
              <span aria-hidden style={liftedCorner('right', 55, false)} />
              <div
                style={{
                  borderRadius: 16,
                  padding: '20px 14px 14px',
                  ...paperSurface('#BFF0D9', PAPER),
                  boxShadow: paperEdges(55, false),
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="bg-white ring-1 ring-black/5 shadow-md p-1 flex flex-col gap-1 shrink-0">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="relative w-9 h-5 rounded-[2px] overflow-hidden bg-neutral-100">
                        <Image
                          src={`/preloader/frame-${i}.webp`}
                          alt=""
                          fill
                          sizes="36px"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ))}
                    <div className="w-5 h-1 bg-neutral-100 rounded-full mx-auto mt-0.5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase text-neutral-500/70">Hasil Akhir</p>
                    <p className="text-xs font-bold text-neutral-900">Strip siap! 📸</p>
                  </div>
                </div>
              </div>
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: pinAnchor(),
                  width: 0,
                  height: 0,
                  pointerEvents: 'none',
                }}
              >
                {pushPinParts('#7C3AED').map((part, k) => (
                  <span key={k} style={part} />
                ))}
              </span>
            </div>
          </motion.div>

          {/* Papan felt - tekstur titik ungu + inset shadow (konsisten dgn testimoni/CTA) */}
          <div
            className="relative rounded-[28px] sm:rounded-[44px] px-4 py-8 sm:px-12 sm:py-14"
            style={FELT_BOARD}
          >
            {/* Push pin besar di puncak mockup - menembus kertas ke papan */}
            <span
              aria-hidden
              style={{
                position: 'absolute',
                left: '50%',
                top: 14,
                width: 0,
                height: 0,
                pointerEvents: 'none',
                zIndex: 40,
              }}
            >
              {pushPinParts('#F2C230').map((part, k) => (
                <span key={k} style={part} />
              ))}
            </span>

            <div className="relative" style={{ transform: 'rotate(-0.8deg)' }}>
              {/* Bingkai kertas putih - photo print dipin di papan (ganti glass-premium) */}
              <div
                style={{
                  borderRadius: 24,
                  padding: '10px 10px 34px',
                  ...paperSurface('#FFFFFF', PAPER),
                  boxShadow: paperEdges(70, false),
                }}
              >
                <div className="relative overflow-hidden aspect-[4/5] sm:aspect-video bg-neutral-900/5 rounded-[14px] border border-black/5">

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

                   {/* Studio Interface Mockup - demo otomatis: ganti langkah sendiri
                       dari Layout sampai Style (lihat HeroStudioPreview di bawah) */}
                   <HeroStudioPreview />
                </div>

                {/* Caption tulis tangan di bingkai photo print */}
                <div className="absolute left-0 right-0 bottom-2.5 flex items-center justify-center gap-2 pointer-events-none">
                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-neutral-400">
                    Live Studio Preview
                  </span>
                  <span className="text-[10px] sm:text-xs text-accent/60">✦</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/** Langkah wizard studio yang didemokan di hero preview. */
const PREVIEW_STEPS = [
  { label: 'Layout' },
  { label: 'Sumber' },
  { label: 'Isi Foto' },
  { label: 'Review' },
  { label: 'Style' },
];

type StripVariant = 'empty' | 'photos' | 'styled';

/** Photostrip mini - tinggi mengikuti stage agar tidak terpotong. */
const MiniStrip = ({ variant }: { variant: StripVariant }) => (
  <motion.div
    animate={{ rotate: [-1, 1, -1] }}
    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    className="h-full max-h-[92%] aspect-[0.42] bg-white shadow-2xl p-1.5 sm:p-2.5 flex flex-col gap-1.5 sm:gap-2 ring-1 ring-black/5"
  >
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className={`flex-1 min-h-0 rounded-sm relative overflow-hidden ${
          variant === 'empty' ? 'border border-dashed border-neutral-300 bg-neutral-50' : 'bg-neutral-100'
        }`}
      >
        {variant === 'empty' ? (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-300">
            <FiImage className="w-3 h-3 sm:w-4 sm:h-4" />
          </div>
        ) : (
          <>
            <Image
              src={`/preloader/frame-${i}.webp`}
              alt=""
              fill
              sizes="(max-width: 640px) 96px, 192px"
              className="object-cover"
              unoptimized
            />
            {variant === 'styled' && (
              <div className="absolute inset-0 bg-linear-to-br from-amber-300/40 to-purple-400/30 mix-blend-multiply" />
            )}
          </>
        )}
      </div>
    ))}
    <div className="h-[6%] min-h-2 shrink-0 flex items-center justify-center">
      <div className="w-1/2 h-full max-h-2 bg-neutral-100 rounded-full" />
    </div>
  </motion.div>
);

/** Label kecil di atas isi panel. */
const PanelLabel = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <span className="text-[8px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-1">
    {icon}
    {children}
  </span>
);

/**
 * Mockup studio di hero - berjalan otomatis dari langkah pertama sampai selesai
 * (Layout → Sumber → Isi Foto → Review → Style → loop), lengkap dengan stepper,
 * isi stage, isi panel, dan hitung mundur kamera 3 → 2 → 1.
 */
const HeroStudioPreview = () => {
  // Satu ticker 900ms → step & countdown turunan (tanpa setState sinkron di effect):
  // 4 tick x 900ms = 3600ms per langkah, dan langkah kamera selalu mulai dari 3.
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick((t) => t + 1), 900);
    return () => clearInterval(timer);
  }, []);

  // Ganti langkah otomatis sampai selesai, lalu ulangi dari awal.
  const step = Math.floor(tick / 4) % PREVIEW_STEPS.length;
  // Hitung mundur 3 → 2 → 1 → jeda, hanya tampil di langkah kamera.
  const countdown = [3, 2, 1, 1][tick % 4];
  // Di langkah Style, tab Bingkai → Filter → Teks ikut berganti tiap siklus.
  const styleTab = Math.floor(tick / 4 / PREVIEW_STEPS.length) % 3;

  const stageVariant: StripVariant | 'camera' =
    step === 2 ? 'camera' : step === 3 ? 'photos' : step === 4 ? 'styled' : 'empty';

  const isLast = step === PREVIEW_STEPS.length - 1;

  /** Isi panel kanan - meniru konten step asli di studio. */
  const renderPanelContent = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-1.5">
            <PanelLabel icon={<FiGrid className="w-2.5 h-2.5" />}>Pilih Layout</PanelLabel>
            <p className="text-[7px] text-neutral-400 leading-tight">Pilih bagaimana foto disusun</p>
            {[
              { id: '4-photo', name: 'Strip Empat', desc: 'Strip klasik isi empat', slots: 4, active: true },
              { id: '2-photo', name: 'Berpasangan', desc: 'Dua foto vertikal', slots: 2, active: false },
              { id: '1-photo', name: 'Satu Foto', desc: 'Satu foto besar', slots: 1, active: false },
            ].map((opt) => (
              <div
                key={opt.id}
                className={`flex items-center gap-2 p-1.5 rounded-lg border ${
                  opt.active
                    ? 'border-primary bg-primary/5 shadow-md shadow-primary/20'
                    : 'bg-white border-neutral-100'
                }`}
              >
                {/* Preview susunan: strip vertikal, bukan grid */}
                <div className="h-10 w-8 shrink-0 flex items-center justify-center bg-neutral-50 rounded-lg border border-neutral-100 p-1">
                  <div className="flex flex-col gap-[2px] w-5">
                    {Array.from({ length: opt.slots }).map((_, s) => (
                      <div
                        key={s}
                        className={`h-1.5 rounded-full ${opt.active ? 'bg-primary' : 'bg-neutral-300'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-[8px] sm:text-[9px] font-bold truncate ${opt.active ? 'text-primary' : 'text-neutral-700'}`}>
                    {opt.name}
                  </p>
                  <p className="text-[7px] text-neutral-400 truncate">{opt.desc}</p>
                </div>
                {opt.active && <FiCheck className="w-2.5 h-2.5 text-primary shrink-0" />}
              </div>
            ))}
          </div>
        );

      case 1:
        return (
          <div className="space-y-1.5">
            <PanelLabel icon={<FiUpload className="w-2.5 h-2.5" />}>Pilih Sumber</PanelLabel>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="flex flex-col items-center gap-1 py-2.5 rounded-lg border border-neutral-100 bg-white text-neutral-400">
                <FiUpload className="w-3.5 h-3.5" />
                <span className="text-[8px] font-bold">Upload</span>
              </div>
              <div className="flex flex-col items-center gap-1 py-2.5 rounded-lg border border-primary bg-primary text-white shadow-md shadow-primary/30 scale-[1.03]">
                <FiCamera className="w-3.5 h-3.5" />
                <span className="text-[8px] font-black">Kamera</span>
              </div>
            </div>
            <p className="hidden sm:block text-[7px] text-neutral-300 text-center leading-relaxed">
              Ambil langsung dari kamera atau upload dari galeri.
            </p>
          </div>
        );

      case 2:
        return (
          <div className="space-y-2 sm:space-y-3">
            {/* Slot progress */}
            <div className="flex items-center justify-between px-2.5 py-1.5 sm:py-2 rounded-xl bg-primary/5 border border-primary/10">
              <span className="text-[8px] sm:text-[9px] font-black text-primary flex items-center gap-1">
                <FiCamera className="w-2.5 h-2.5" /> Foto terpilih
              </span>
              <span className="text-[9px] sm:text-[10px] font-black text-primary tabular-nums">2 / 4</span>
            </div>

            {/* Pilih durasi countdown */}
            <div className="space-y-1.5">
              <PanelLabel icon={<FiClock className="w-2.5 h-2.5" />}>Hitung Mundur</PanelLabel>
              <div className="grid grid-cols-4 gap-1">
                {['MATI', '3 dtk', '5 dtk', '10 dtk'].map((t) => (
                  <div
                    key={t}
                    className={`h-6 sm:h-7 rounded-lg flex items-center justify-center text-[7px] sm:text-[8px] font-bold border ${
                      t === '3 dtk'
                        ? 'bg-primary text-white border-primary shadow-md shadow-primary/30 scale-105'
                        : 'bg-white text-neutral-400 border-neutral-100'
                    }`}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Aksi utama */}
            <div className="h-8 sm:h-10 rounded-xl bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-black">
              <FiCamera className="w-3 h-3" /> Mulai Sesi (2 foto)
            </div>

            <p className="hidden sm:block text-[7px] text-neutral-300 text-center leading-relaxed">
              Kamera menjepret otomatis sampai semua slot terisi.
            </p>
          </div>
        );

      case 3:
        return (
          <div className="space-y-1.5">
            <PanelLabel icon={<FiCheck className="w-2.5 h-2.5" />}>Cek &amp; Retake</PanelLabel>
            <div className="grid grid-cols-4 gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="relative aspect-[3/2] rounded-md overflow-hidden ring-1 ring-neutral-100 bg-neutral-100">
                  <Image
                    src={`/preloader/frame-${i}.webp`}
                    alt=""
                    fill
                    sizes="60px"
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-primary flex items-center justify-center">
                    <FiCheck className="w-1.5 h-1.5 text-white" />
                  </div>
                </div>
              ))}
            </div>
            <div className="h-6 sm:h-7 rounded-lg border border-neutral-200 flex items-center justify-center text-[8px] font-bold text-neutral-400">
              Retake Foto
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-1.5">
            {/* Tab Bingkai / Filter / Teks - sama seperti StepStyle asli */}
            <div className="grid grid-cols-3 gap-1">
              {[
                { id: 'frame', label: 'Bingkai', icon: <FiImage className="w-2.5 h-2.5" /> },
                { id: 'filter', label: 'Filter', icon: <FiEdit3 className="w-2.5 h-2.5" /> },
                { id: 'text', label: 'Teks', icon: <FiType className="w-2.5 h-2.5" /> },
              ].map((tab, i) => (
                <div
                  key={tab.id}
                  className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg text-[7px] font-black uppercase tracking-wide border-2 ${
                    styleTab === i
                      ? 'bg-primary text-white border-primary shadow-md shadow-primary/25'
                      : 'bg-white text-neutral-500 border-neutral-100'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </div>
              ))}
            </div>

            {/* Konten tab - mengikuti panel asli */}
            {styleTab === 0 && (
              <>
                <div className="flex gap-1 overflow-hidden">
                  {['Semua', 'Minimalis', 'Lucu'].map((c, i) => (
                    <span
                      key={c}
                      className={`px-1.5 h-4 rounded-md flex items-center text-[6.5px] font-black uppercase tracking-wide shrink-0 ${
                        i === 0 ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-1">
                  {[
                    'bg-white border-neutral-200',
                    'bg-pink-50 bg-[radial-gradient(#fbcfe8_1.5px,transparent_1.5px)] [background-size:6px_6px]',
                    'bg-gradient-to-br from-purple-300 to-pink-300',
                    'bg-gradient-to-br from-gray-800 to-gray-900',
                    'bg-gradient-to-br from-cyan-400 to-blue-600',
                    'bg-gradient-to-br from-orange-200 to-amber-300',
                  ].map((cls, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-md border-2 ${cls} ${
                        i === 2 ? 'border-primary ring-2 ring-primary/20' : 'border-neutral-100'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {styleTab === 1 && (
              <>
                <div className="flex gap-1 overflow-hidden">
                  {['Semua', 'Natural', 'Warm', 'Cool'].map((c, i) => (
                    <span
                      key={c}
                      className={`px-1.5 h-4 rounded-md flex items-center text-[6.5px] font-black uppercase tracking-wide shrink-0 ${
                        i === 0 ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { name: 'Normal', cls: '' },
                    { name: 'Hangat', cls: 'sepia-[0.25] saturate-125' },
                    { name: 'Retro', cls: 'sepia-[0.5] contrast-125' },
                    { name: 'B&W', cls: 'grayscale' },
                  ].map((f, i) => (
                    <div key={f.name} className="space-y-0.5">
                      <div className={`relative aspect-square rounded-md overflow-hidden border-2 ${i === 1 ? 'border-primary' : 'border-neutral-100'}`}>
                        <Image
                          src="/preloader/frame-1.webp"
                          alt=""
                          fill
                          sizes="48px"
                          className={`object-cover ${f.cls}`}
                          unoptimized
                        />
                      </div>
                      <p className="text-[6.5px] font-bold text-neutral-400 text-center truncate">{f.name}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {styleTab === 2 && (
              <div className="space-y-1">
                <div className="rounded-lg border border-neutral-100 bg-neutral-50 px-2 py-1.5">
                  <p className="text-[8px] font-bold text-neutral-700 text-center">SnapStrip ✨</p>
                </div>
                <div className="flex gap-1 overflow-hidden">
                  {['Jakarta', 'Inter', 'Bebas', 'Satisfy'].map((f, i) => (
                    <span
                      key={f}
                      className={`px-1 h-4 rounded-md flex items-center text-[6.5px] font-bold shrink-0 ${
                        i === 0 ? 'bg-primary text-white' : 'bg-neutral-100 text-neutral-500'
                      }`}
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="h-5 rounded-lg border border-dashed border-neutral-200 flex items-center justify-center text-[7px] font-bold text-neutral-400">
                  + Tambah Teks
                </div>
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="absolute inset-0 pt-12 flex flex-col">
      {/* Studio Header: logo + horizontal stepper (state ikut demo) */}
      <div className="shrink-0 h-9 sm:h-11 bg-white border-b border-neutral-100 flex items-center justify-between px-3 sm:px-5 z-10">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-md bg-primary shadow-md shadow-primary/30" />
          <span className="text-[10px] sm:text-xs font-black text-neutral-800">
            SnapStrip<span className="text-accent">.</span>
          </span>
        </div>

        <ol className="hidden sm:flex items-center gap-1">
          {PREVIEW_STEPS.map((s, index) => {
            const state = index < step ? 'done' : index === step ? 'active' : 'todo';
            return (
              <React.Fragment key={s.label}>
                {index > 0 && (
                  <div className={`w-4 lg:w-5 h-0.5 rounded-full ${index <= step ? 'bg-primary' : 'bg-neutral-200'}`} />
                )}
                <li className={`flex items-center gap-1 px-1.5 py-0.5 rounded-lg ${state === 'active' ? 'bg-primary/5' : ''}`}>
                  <span
                    className={`w-4 h-4 lg:w-5 lg:h-5 rounded-full flex items-center justify-center text-[8px] lg:text-[9px] font-black shrink-0 transition-all ${
                      state === 'active'
                        ? 'bg-primary text-white shadow-md shadow-primary/30 scale-110'
                        : state === 'done'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-neutral-100 text-neutral-400'
                    }`}
                  >
                    {state === 'done' ? <FiCheck className="w-2 h-2 lg:w-2.5 lg:h-2.5" /> : index + 1}
                  </span>
                  <span
                    className={`text-[9px] lg:text-[10px] font-bold ${
                      state === 'active' ? 'text-primary' : state === 'done' ? 'text-neutral-500' : 'text-neutral-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </li>
              </React.Fragment>
            );
          })}
        </ol>

        <FiX className="w-3.5 h-3.5 text-neutral-400 sm:hidden" />
        {/* Mobile: tampilkan progres langkah karena stepper penuh disembunyikan */}
        <span className="sm:hidden text-[9px] font-black uppercase tracking-widest text-neutral-400">
          {step + 1}/{PREVIEW_STEPS.length}
        </span>
        <FiX className="hidden sm:block w-3.5 h-3.5 text-neutral-400" />
      </div>

      {/* Body: stage kiri + panel kontrol kanan */}
      <div className="flex-1 min-h-0 flex">
        {/* Stage */}
        <div className="flex-1 relative overflow-hidden bg-[#f0f0f0]">
          <div
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '14px 14px' }}
          />

          {/* Zoom controls */}
          <div className="absolute right-2 top-2 flex items-center gap-1.5 bg-white/90 rounded-xl shadow-sm border border-neutral-200 px-2 py-1 z-10">
            <span className="text-[9px] font-bold text-neutral-400">&#8722;</span>
            <span className="text-[8px] font-black text-primary tabular-nums">100%</span>
            <span className="text-[9px] font-bold text-neutral-400">+</span>
          </div>

          {/* Konten stage - ganti per langkah */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center justify-center p-3"
            >
              {stageVariant === 'camera' ? (
                /* Kamera fullscreen (step Isi Foto) */
                <div className="h-full aspect-[3/4] max-w-[64%] rounded-2xl sm:rounded-3xl ring-4 sm:ring-8 ring-white shadow-2xl overflow-hidden relative bg-linear-to-b from-neutral-700 to-neutral-900">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.16),transparent_60%)]" />

                  <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded-full bg-black/40 backdrop-blur text-[8px] font-black text-white tabular-nums">
                    2 / 4
                  </div>

                  {/* Hitung mundur berjalan 3 → 2 → 1 (default 3 detik) */}
                  <motion.div
                    key={countdown}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="text-4xl sm:text-6xl font-black text-white/90 drop-shadow-xl">{countdown}</span>
                  </motion.div>

                  <div className="absolute bottom-2 inset-x-0 flex justify-center">
                    <span className="text-[7px] sm:text-[8px] font-black uppercase tracking-widest text-white/50">
                      Hitung Mundur
                    </span>
                  </div>
                </div>
              ) : (
                /* Photostrip + dekorasi per langkah */
                <div className="relative h-full w-full flex items-center justify-center">
                  <div className="relative h-full flex items-center justify-center w-fit">
                    <MiniStrip variant={stageVariant} />

                  {/* Langkah Sumber: chip upload & kamera */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 }}
                      className="absolute -right-8 sm:-right-12 flex flex-col gap-1.5"
                    >
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-xl bg-white shadow-lg border border-neutral-100 flex items-center justify-center text-neutral-400">
                        <FiUpload className="w-3 h-3" />
                      </div>
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-xl bg-primary shadow-lg shadow-primary/30 flex items-center justify-center text-white">
                        <FiCamera className="w-3 h-3" />
                      </div>
                    </motion.div>
                  )}

                  {/* Langkah Review: badge semua foto masuk */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 }}
                      className="absolute -top-3 -right-4 sm:-right-8 px-2 py-1 rounded-full bg-green-500 text-white shadow-lg text-[8px] font-black flex items-center gap-1"
                    >
                      <FiCheck className="w-2.5 h-2.5" /> 4 foto
                    </motion.div>
                  )}

                  {/* Langkah Style: stiker */}
                  {step === 4 && (
                    <>
                      <motion.span
                        animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute -top-4 -left-5 sm:-left-8 text-2xl sm:text-4xl drop-shadow-xl"
                      >
                        ✨
                      </motion.span>
                      <motion.span
                        animate={{ y: [0, 8, 0], rotate: [0, -12, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                        className="absolute -bottom-3 -right-4 sm:-right-7 text-2xl sm:text-3xl drop-shadow-xl"
                      >
                        🌈
                      </motion.span>
                    </>
                  )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Panel kontrol kanan - desktop: kolom; mobile: bottom sheet (mirror studio) */}
        <div className="hidden sm:flex w-[38%] max-w-[170px] sm:max-w-[240px] bg-white border-l border-neutral-100 flex-col shrink-0">
          <div className="flex-1 min-h-0 p-2.5 sm:p-4 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {renderPanelContent()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav bawah */}
          <div className="shrink-0 border-t border-neutral-100 p-2 sm:p-3 flex items-center gap-2">
            {step > 0 && (
              <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-400 shrink-0">
                <FiArrowLeft className="w-3 h-3" />
              </div>
            )}
            <div className="flex-1 h-7 sm:h-8 rounded-lg bg-primary text-white shadow-md shadow-primary/30 flex items-center justify-center gap-1 text-[9px] sm:text-[10px] font-black">
              {isLast ? (
                'Buat Foto Strip'
              ) : (
                <>
                  Lanjut <FiArrowRight className="w-2.5 h-2.5" />
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile: panel bawah, tinggi terbatas seperti bottom sheet studio */}
      <div className="sm:hidden shrink-0 bg-white border-t border-neutral-100 rounded-t-2xl shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="flex justify-center pt-1.5 pb-0.5">
          <div className="w-8 h-1 bg-neutral-300 rounded-full" />
        </div>
        <div className="px-3 pb-2 min-h-[74px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {renderPanelContent()}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="px-3 pb-2 flex items-center gap-2">
          {step > 0 && (
            <div className="w-7 h-7 rounded-lg border border-neutral-200 flex items-center justify-center text-neutral-400 shrink-0">
              <FiArrowLeft className="w-3 h-3" />
            </div>
          )}
          <div className="flex-1 h-7 rounded-lg bg-primary text-white shadow-md shadow-primary/30 flex items-center justify-center gap-1 text-[9px] font-black">
            {isLast ? (
              'Buat Foto Strip'
            ) : (
              <>
                Lanjut <FiArrowRight className="w-2.5 h-2.5" />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
