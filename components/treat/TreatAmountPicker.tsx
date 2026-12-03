// language: TSX · file: components/treat/TreatAmountPicker.tsx · runtime: Next.js App Router (React 19), browser
// *Pilih nominal traktir: preset Rp5rb/10rb/25rb (klik langsung aktif) + input custom
// *("Rp lain", commit saat blur/Enter biar ngetik nggak ke-clamp tiap ketikan).
// *Nilai dikontrol parent - dipakai TreatSection (kolom kiri) & lightbox QrisCard.
"use client";

import React, { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import {
  TREAT_AMOUNTS,
  TREAT_MIN_AMOUNT,
  TREAT_MAX_AMOUNT,
  formatRupiah,
} from '@/lib/treat';

interface TreatAmountPickerProps {
  amount: number | null;
  onChange: (amount: number | null) => void;
  /** Mode kecil untuk lightbox - chip & input lebih padat. */
  compact?: boolean;
}

export const TreatAmountPicker = ({ amount, onChange, compact = false }: TreatAmountPickerProps) => {
  const [customText, setCustomText] = useState('');

  // Sinkron dari luar (preset diklik / reset) selama user tidak sedang mengetik custom
  useEffect(() => {
    if (amount !== null && amount >= TREAT_MIN_AMOUNT) setCustomText('');
    if (amount === null) setCustomText('');
  }, [amount]);

  const commitCustom = () => {
    const parsed = Number.parseInt(customText.replace(/[^\d]/g, ''), 10);
    if (Number.isFinite(parsed) && customText.trim() !== '') {
      const clamped = Math.min(TREAT_MAX_AMOUNT, Math.max(TREAT_MIN_AMOUNT, parsed));
      onChange(clamped);
      setCustomText('');
    } else if (amount !== null && amount < TREAT_MIN_AMOUNT) {
      setCustomText('');
    }
  };

  const isCustomActive =
    amount !== null && !TREAT_AMOUNTS.some((preset) => preset.value === amount);

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      <div className={`flex flex-wrap ${compact ? 'gap-2' : 'gap-3'}`}>
        {TREAT_AMOUNTS.map((preset) => {
          const active = amount === preset.value;
          return (
            <button
              key={preset.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? null : preset.value)}
              className={[
                'rounded-2xl border px-4 py-3 text-left transition-all active:scale-95',
                compact ? 'px-3 py-2' : '',
                active
                  ? 'border-primary bg-primary text-white shadow-lg shadow-primary/25'
                  : 'border-neutral-200 bg-neutral-50 hover:border-primary/40 hover:bg-primary/5',
              ].join(' ')}
            >
              <div className={`text-sm font-black ${active ? 'text-white' : 'text-neutral-900'}`}>
                {formatRupiah(preset.value)}
              </div>
              {!compact && (
                <div className={`text-xs font-medium ${active ? 'text-white/80' : 'text-neutral-500'}`}>
                  {preset.treat}
                </div>
              )}
            </button>
          );
        })}

        {/* Custom: input Rp lain + chip aktif yang bisa di-clear */}
        <div
          className={[
            'rounded-2xl border transition-all',
            compact ? 'px-3 py-2' : 'px-4 py-3',
            isCustomActive || customText !== ''
              ? 'border-primary bg-primary/5'
              : 'border-neutral-200 bg-neutral-50',
          ].join(' ')}
        >
          <label className="block">
            <span
              className={`block text-xs font-black uppercase tracking-wider ${
                isCustomActive ? 'text-primary' : 'text-neutral-400'
              }`}
            >
              Rp lain
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={customText}
              placeholder={isCustomActive ? formatRupiah(amount!) : 'ketik nominal'}
              onChange={(e) => setCustomText(e.target.value.replace(/[^\d]/g, '').slice(0, 8))}
              onBlur={commitCustom}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  commitCustom();
                  (e.currentTarget as HTMLInputElement).blur();
                }
              }}
              aria-label="Nominal custom dalam Rupiah"
              className={`w-28 bg-transparent text-sm font-black outline-none placeholder:text-neutral-400 ${
                isCustomActive ? 'text-primary' : 'text-neutral-900'
              }`}
            />
          </label>
        </div>

        {amount !== null && (
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Hapus nominal (bebas isi)"
            className="self-stretch rounded-2xl border border-dashed border-neutral-300 px-3 text-neutral-400 hover:border-primary/50 hover:text-primary transition-colors"
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>

      <p className={`text-neutral-400 font-medium ${compact ? 'text-[11px]' : 'text-xs'}`}>
        {amount === null
          ? 'Belum ada nominal - pas discan, bebas mau berapa aja.'
          : `Nominal ${formatRupiah(amount)} otomatis kebawa saat discan.`}
      </p>
    </div>
  );
};