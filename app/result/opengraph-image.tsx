// language: TSX · file: app/result/opengraph-image.tsx - runtime: Next.js App Router (edge OG route)
// *OG image dinamis untuk /result - menampilkan kartu ber-branding (bukan foto
// *user, yang memang tidak pernah meninggalkan browser demi privasi). Dipakai
// *saat link /result dibagikan ke WA/IG/X. Warna & wordmark konsisten brand.
import { ImageResponse } from 'next/og';

export const alt = 'SnapStrip - foto strip aesthetic kamu sudah siap dibagikan';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function ResultOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '72px 96px',
          background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 55%, #EC4899 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Kolom kiri: wordmark + headline */}
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 620 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 36 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: 'rgba(255,255,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
                fontWeight: 900,
              }}
            >
              S
            </div>
            <span style={{ display: 'flex', fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' }}>
              SnapStrip<span style={{ opacity: 0.6 }}>.</span>
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            <span>Strip kamu</span>
            <span>sudah siap!</span>
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, opacity: 0.9, marginTop: 24 }}>
            Bikin foto strip aesthetic langsung dari browser — gratis.
          </div>
        </div>

        {/* Kolom kanan: siluet strip foto */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            padding: 20,
            borderRadius: 28,
            background: '#FFFFFF',
            boxShadow: '0 32px 80px rgba(0,0,0,0.25)',
            transform: 'rotate(4deg)',
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                width: 190,
                height: 88,
                borderRadius: 14,
                display: 'flex',
                background: `linear-gradient(135deg, ${
                  ['#F5F5F5', '#EDE9FE', '#FCE7F3', '#F5F5F5'][i]
                } 0%, ${['#E5E5E5', '#DDD6FE', '#FBCFE8', '#E5E5E5'][i]} 100%)`,
              }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}