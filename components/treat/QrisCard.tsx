// language: TSX · file: components/treat/QrisCard.tsx · runtime: Next.js App Router (React 19), browser
// *QRIS dinamis self-contained: render QR dari payload ber-54 (nominal), klik → lightbox
// *besar (Esc + backdrop untuk tutup), unduh PNG (dataURL qrcode, 1024px, tajam buat print).
// *variant="card"  → kartu presentasi (landing TreatSection)
// *variant="thumb"  → preview kecil (thumbnail TreatPrompt)
// *open/onOpenChange opsional → parent boleh kontrol lightbox dari luar (TreatPrompt modal lama).
"use client";

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import QRCode from 'qrcode';
import { FiDownload, FiX, FiCoffee, FiMaximize2 } from 'react-icons/fi';
import { QRIS_ALT, buildQrisPayload, formatRupiah } from '@/lib/treat';
import { TreatAmountPicker } from '@/components/treat/TreatAmountPicker';

interface QrisCardProps {
  /** null = tanpa nominal (scan bebas isi). */
  amount: number | null;
  /** Dipakai lightbox supaya picker di dalamnya ikut sinkron dengan parent. */
  onAmountChange?: (amount: number | null) => void;
  variant?: 'card' | 'thumb';
  /** Kontrol lightbox opsional (untuk tombol "Scan QRIS" dari parent). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const QR_OPTIONS: QRCode.QRCodeToDataURLOptions = {
  width: 1024,
  margin: 2,
  errorCorrectionLevel: 'M',
  color: { dark: '#111827', light: '#ffffff' },
};

export const QrisCard = ({
  amount,
  onAmountChange,
  variant = 'card',
  open,
  onOpenChange,
}: QrisCardProps) => {
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [internalOpen, setInternalOpen] = useState(false);

  const isOpen = open ?? internalOpen;
  const setOpen = (next: boolean) => {
    setInternalOpen(next);
    onOpenChange?.(next);
  };

  // Regenerasi QR tiap nominal berubah (batal kalau sudah keburu ganti lagi)
  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(buildQrisPayload(amount), QR_OPTIONS)
      .then((url) => {
        if (!cancelled) setQrUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrUrl(null);
      });
    return () => {
      cancelled = true;
    };
  }, [amount]);

  // Esc + kunci scroll saat lightbox terbuka
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleDownload = () => {
    if (!qrUrl) return;
    const anchor = document.createElement('a');
    anchor.href = qrUrl;
    anchor.download = amount
      ? `snapstrip-qris-${amount}.png`
      : 'snapstrip-qris.png';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const qrImage = qrUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={qrUrl}
      alt={QRIS_ALT}
      className="w-full aspect-square rounded-2xl bg-white"
      draggable={false}
    />
  ) : (
    <div className="w-full aspect-square rounded-2xl bg-linear-to-br from-primary/10 to-accent/10 animate-pulse" />
  );

  if (variant === 'thumb') {
    return (
      <>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka QRIS untuk diperbesar & diunduh"
          className="relative shrink-0 w-16 sm:w-20 rounded-2xl bg-white p-1.5 ring-1 ring-neutral-200 shadow-md hover:ring-primary/40 hover:-translate-y-0.5 active:translate-y-0 transition-all group"
        >
          {qrImage}
          <span className="absolute -top-1.5 -right-1.5 p-1 rounded-full bg-primary text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
            <FiMaximize2 className="w-3 h-3" />
          </span>
          {amount !== null && (
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-neutral-900 text-white text-[9px] font-black px-2 py-0.5 whitespace-nowrap shadow">
              {formatRupiah(amount)}
            </span>
          )}
        </button>
        <QrisLightbox
          isOpen={isOpen}
          onClose={() => setOpen(false)}
          qrUrl={qrUrl}
          amount={amount}
          onAmountChange={onAmountChange}
          onDownload={handleDownload}
        />
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Perbesar QRIS"
        className="relative block w-full text-left group"
      >
        <div className="rounded-[28px] bg-white p-4 sm:p-5 shadow-lg ring-1 ring-neutral-200 group-hover:ring-primary/40 group-hover:-translate-y-0.5 transition-all">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-neutral-400">
              QRIS · SnapStrip
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-black ${
                amount === null
                  ? 'bg-neutral-100 text-neutral-500'
                  : 'bg-primary text-white'
              }`}
            >
              {amount === null ? 'Bebas isi' : formatRupiah(amount)}
            </span>
          </div>
          {qrImage}
          <div className="mt-3 flex items-end justify-between gap-2">
            {/* Helper sinkron state — wallet list sudah ada di caption bawah kartu (DRY) */}
            <p className="text-[11px] font-semibold text-neutral-500 leading-tight">
              {amount === null ? (
                'Nominal bebas saat scan'
              ) : (
                <>
                  Nominal terpasang:{' '}
                  <span className="text-neutral-900 font-black">{formatRupiah(amount)}</span>
                </>
              )}
            </p>
            <span className="shrink-0 inline-flex items-center gap-1 rounded-xl bg-neutral-50 px-2.5 py-1.5 text-[10px] font-black text-neutral-500 group-hover:bg-primary group-hover:text-white transition-colors">
              <FiMaximize2 className="w-3 h-3" /> Besar · Unduh
            </span>
          </div>
        </div>
      </button>
      <QrisLightbox
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        qrUrl={qrUrl}
        amount={amount}
        onAmountChange={onAmountChange}
        onDownload={handleDownload}
      />
    </>
  );
};

interface QrisLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  qrUrl: string | null;
  amount: number | null;
  onAmountChange?: (amount: number | null) => void;
  onDownload: () => void;
}

/** Lightbox besar — portal ke body biar di atas stack apa pun (nav z-50 dsb). */
const QrisLightbox = ({
  isOpen,
  onClose,
  qrUrl,
  amount,
  onAmountChange,
  onDownload,
}: QrisLightboxProps) => {
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => setHasMounted(true), []);
  if (!hasMounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              // Klik di luar kartu dialog = tutup (padding wrapper / area kosong)
              const target = e.target as HTMLElement;
              if (!target.closest('[role="dialog"]')) onClose();
            }}
            className="fixed inset-0 z-[80] overflow-y-auto"
          >
            {/* Scroll + center: konten lebih tinggi dari viewport (desktop pendek) →
                rata-atas & tetap bisa di-scroll, tidak terpotong seperti translate-centering */}
            <div className="min-h-full flex items-center justify-center p-3">
              <motion.div
                initial={{ scale: 0.9, y: 24 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 16 }}
                transition={{ type: 'spring', damping: 24, stiffness: 300 }}
                role="dialog"
                aria-modal="true"
                aria-label="QRIS SnapStrip — diperbesar"
                className="w-[min(92vw,440px)] rounded-[32px] bg-white p-5 sm:p-6 shadow-2xl"
              >
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-primary">
                <FiCoffee className="w-3.5 h-3.5" /> Traktir SnapStrip
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup QRIS"
                className="p-2 -m-2 text-neutral-400 hover:text-neutral-900 transition-colors"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                Nominal otomatis saat scan
              </span>
              <span
                className={`rounded-full px-3 py-1.5 text-xs font-black ${
                  amount === null ? 'bg-neutral-100 text-neutral-500' : 'bg-primary text-white'
                }`}
              >
                {amount === null ? 'Bebas isi berapa aja' : formatRupiah(amount)}
              </span>
            </div>

            <div className="rounded-3xl bg-linear-to-br from-primary/8 to-accent/8 p-3 ring-1 ring-neutral-200">
              {qrUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrUrl}
                  alt={QRIS_ALT}
                  className="w-full aspect-square rounded-2xl bg-white shadow-lg"
                  draggable={false}
                />
              ) : (
                <div className="w-full aspect-square rounded-2xl bg-white/60 animate-pulse" />
              )}
            </div>

            {/* Pilih nominal langsung di lightbox — QR ikut update real-time */}
            {onAmountChange && (
              <div className="mt-4">
                <TreatAmountPicker amount={amount} onChange={onAmountChange} compact />
              </div>
            )}

            <button
              type="button"
              onClick={onDownload}
              disabled={!qrUrl}
              className="mt-4 w-full h-13 py-3.5 rounded-2xl bg-neutral-900 text-white text-sm font-black inline-flex items-center justify-center gap-2 hover:bg-primary disabled:opacity-50 transition-colors shadow-lg shadow-primary/20"
            >
              <FiDownload className="w-4 h-4" /> Unduh QRIS PNG
            </button>

            <p className="mt-3 text-center text-[11px] font-medium text-neutral-400 leading-relaxed">
              Simpen gambarnya, scan dari kamera HP mana aja — nominalnya udah kebawa.
            </p>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
};