// language: TS · file: lib/treat.ts · runtime: universal (Next.js shared module)
// *Konstanta + generator QRIS dinamis untuk section traktir (DRY landing & result).
// *
// *Mekanisme nominal dinamis: isi /qris.png adalah QR statis berisi payload EMVCo TLV
// *(tag 2 digit + len 2 digit + value). Nominal disisipkan sebagai field 54
// *(Transaction Amount) tepat SEBELUM field 58 (currency), lalu CRC field 63 dihitung
// *ulang (CRC16-CCITT-FALSE, poly 0x1021 init 0xFFFF) — format integer karena field 53
// *base hanya "360" (IDR tanpa decimal indicator → ISO 4217 IDR punya 0 desimal).
// *GoPay · OVO · DANA · ShopeePay · m-banking membaca field 54 → langsung segitu nominalnya.

/** Payload QRIS statis hasil decode public/qris.png (tag 00…63, CRC asli 9C89). */
export const QRIS_BASE_PAYLOAD =
  '00020101021126570011ID.DANA.WWW011893600915303289704002090328970400303UMI51440014ID.CO.QRIS.WWW0215ID10265398251450303UMI5204737253033605802ID5905empee6012Kota Cirebon61054515563049C89';

export const QRIS_SRC = '/qris.png';

export const QRIS_ALT = 'QRIS SnapStrip — scan untuk traktir creator';

/** Preset nominal (nilai numerik) — dipakai TreatSection & TreatPrompt. */
export const TREAT_AMOUNTS = [
  { value: 5000, label: 'Rp5.000', treat: '1 kopi' },
  { value: 10000, label: 'Rp10.000', treat: 'bakso semangkok' },
  { value: 15000, label: 'Rp15.000', treat: 'nasi goreng spesial' },
  { value: 25000, label: 'Rp25.000', treat: 'nasi padang komplit' },
] as const;

/** Batas input custom (QRIS merchant umumnya mentok di Rp10 juta per transaksi). */
export const TREAT_MIN_AMOUNT = 1000;
export const TREAT_MAX_AMOUNT = 10000000;

/** Format angka → label Indonesia: 10000 → "Rp10.000". */
export const formatRupiah = (value: number): string =>
  `Rp${Math.round(value).toLocaleString('id-ID')}`;

interface TlvField {
  tag: string;
  value: string;
}

/** Parse payload EMVCo TLV → daftar field (throw kalau len tidak valid). */
const parseTlv = (payload: string): TlvField[] => {
  const fields: TlvField[] = [];
  let i = 0;
  while (i < payload.length) {
    if (i + 4 > payload.length) throw new Error(`QRIS TLV terpotong di offset ${i}`);
    const tag = payload.slice(i, i + 2);
    const len = Number.parseInt(payload.slice(i + 2, i + 4), 10);
    if (!Number.isFinite(len)) throw new Error(`QRIS TLV len tidak valid di tag ${tag}`);
    const value = payload.slice(i + 4, i + 4 + len);
    if (value.length !== len) throw new Error(`QRIS TLV value tag ${tag} tidak lengkap`);
    fields.push({ tag, value });
    i += 4 + len;
  }
  return fields;
};

/** CRC16-CCITT-FALSE (EMVCo QR spec §7.1 "6304"). */
const crc16CcittFalse = (data: string): number => {
  let crc = 0xffff;
  for (let i = 0; i < data.length; i++) {
    crc ^= data.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc;
};

/**
 * Susun payload QRIS final dari base + nominal opsional.
 * - amount null / 0  → payload persis identik dengan base (scan bebas isi berapa aja)
 * - amount > 0       → sisipkan "54" (len) (integer) sebelum field 58, CRC 63 dihitung ulang
 */
export const buildQrisPayload = (amount?: number | null): string => {
  const fields = parseTlv(QRIS_BASE_PAYLOAD);
  const amountValue =
    amount && amount > 0 ? String(Math.round(amount)) : null;

  let rebuilt = '';
  let inserted = false;
  for (const field of fields) {
    // Buang 54 lama (jika ada) & 63 (CRC lama) — CRC selalu dihitung ulang di akhir
    if (field.tag === '54' || field.tag === '63') continue;
    if (amountValue && !inserted && field.tag === '58') {
      rebuilt += `54${String(amountValue.length).padStart(2, '0')}${amountValue}`;
      inserted = true;
    }
    rebuilt += `${field.tag}${String(field.value.length).padStart(2, '0')}${field.value}`;
  }
  if (amountValue && !inserted) {
    rebuilt += `54${String(amountValue.length).padStart(2, '0')}${amountValue}`;
  }

  const withCrcHeader = `${rebuilt}6304`;
  const crc = crc16CcittFalse(withCrcHeader)
    .toString(16)
    .toUpperCase()
    .padStart(4, '0');
  return `${withCrcHeader}${crc}`;
};