// language: TS · file: lib/treat.ts · runtime: universal (Next.js shared module)
// *Konstanta bersama section traktir (landing TreatSection + result TreatPrompt) — DRY.

export const QRIS_SRC = '/qris.png';

export const QRIS_ALT = 'QRIS SnapStrip — scan untuk traktir creator';

export const TREAT_AMOUNTS = [
  { amount: 'Rp5.000', treat: '1 kopi ☕' },
  { amount: 'Rp10.000', treat: 'segepok boba 🧋' },
  { amount: 'Rp25.000', treat: 'nasi padang komplit 🍜' },
] as const;