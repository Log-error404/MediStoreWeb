import React from 'react';
import { MapPin, Phone, Printer } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { PageBanner } from '../components/PageBanner';
import { STORE_INFO } from '../data/pharmacyData';

export const QrPosterPage: React.FC = () => {
  return (
    <div>
      <div className="no-print">
        <PageBanner
          title="Store QR Poster (A4)"
          subtitle="Printable Counter & Window Display"
        />
      </div>

      <section style={{ padding: '32px 0 56px' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <div className="no-print" style={{ display: 'flex', gap: '12px' }}>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={16} />
              Print A4 Poster
            </button>
          </div>

          {/* A4 Poster Sheet */}
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: '520px',
              aspectRatio: '210 / 297',
              backgroundColor: '#FFFFFF',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '44px 32px 36px',
              textAlign: 'center',
            }}
          >
            {/* Top Green Corner Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 90"
              fill="none"
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', pointerEvents: 'none' }}
            >
              <path d="M0 0H210C150 48 80 76 0 84V0Z" fill="#16865B" />
            </svg>

            {/* Bottom Green Wave Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 520 90"
              fill="none"
              style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', pointerEvents: 'none' }}
            >
              <path d="M0 50C140 16 320 74 520 26V90H0V50Z" fill="#16865B" opacity="0.12" />
              <path d="M0 68C180 34 360 84 520 52V90H0V68Z" fill="#16865B" />
            </svg>

            <div style={{ position: 'relative', zIndex: 1, marginTop: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <BrandLogo size="lg" showTagline />
              </div>
            </div>

            {/* QR Frame */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div
                style={{
                  position: 'relative',
                  padding: '22px',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 4px 14px rgba(21, 54, 92, 0.06)',
                }}
              >
                {/* Crisp Vector QR Pattern */}
                <svg
                  width="196"
                  height="196"
                  viewBox="0 0 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="QR Code for Aarogya Medical Store"
                >
                  <rect width="25" height="25" fill="#FFFFFF" />
                  {/* Top-left finder */}
                  <rect x="1" y="1" width="7" height="7" fill="#111827" />
                  <rect x="2" y="2" width="5" height="5" fill="#FFFFFF" />
                  <rect x="3" y="3" width="3" height="3" fill="#111827" />
                  {/* Top-right finder */}
                  <rect x="17" y="1" width="7" height="7" fill="#111827" />
                  <rect x="18" y="2" width="5" height="5" fill="#FFFFFF" />
                  <rect x="19" y="3" width="3" height="3" fill="#111827" />
                  {/* Bottom-left finder */}
                  <rect x="1" y="17" width="7" height="7" fill="#111827" />
                  <rect x="2" y="18" width="5" height="5" fill="#FFFFFF" />
                  <rect x="3" y="19" width="3" height="3" fill="#111827" />
                  {/* Data modules */}
                  <rect x="10" y="2" width="2" height="2" fill="#111827" />
                  <rect x="13" y="1" width="2" height="3" fill="#111827" />
                  <rect x="9" y="5" width="3" height="2" fill="#111827" />
                  <rect x="14" y="6" width="2" height="2" fill="#111827" />
                  <rect x="2" y="10" width="3" height="2" fill="#111827" />
                  <rect x="6" y="9" width="2" height="3" fill="#111827" />
                  <rect x="10" y="9" width="5" height="5" fill="#16865B" />
                  <rect x="11" y="10" width="3" height="3" fill="#FFFFFF" />
                  <rect x="12" y="11" width="1" height="1" fill="#15365C" />
                  <rect x="17" y="10" width="2" height="3" fill="#111827" />
                  <rect x="21" y="9" width="3" height="2" fill="#111827" />
                  <rect x="19" y="13" width="4" height="2" fill="#111827" />
                  <rect x="2" y="13" width="2" height="3" fill="#111827" />
                  <rect x="6" y="14" width="3" height="2" fill="#111827" />
                  <rect x="10" y="16" width="2" height="3" fill="#111827" />
                  <rect x="13" y="17" width="3" height="2" fill="#111827" />
                  <rect x="17" y="17" width="2" height="2" fill="#111827" />
                  <rect x="20" y="16" width="3" height="3" fill="#111827" />
                  <rect x="10" y="21" width="4" height="2" fill="#111827" />
                  <rect x="16" y="21" width="3" height="2" fill="#111827" />
                  <rect x="21" y="21" width="3" height="3" fill="#111827" />
                </svg>
              </div>

              <div
                style={{
                  marginTop: '18px',
                  backgroundColor: 'var(--color-navy)',
                  color: '#FFFFFF',
                  padding: '10px 24px',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: 600,
                }}
              >
                Scan to view pharmacy details.
              </div>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '18px',
                paddingBottom: '26px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--color-navy)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={15} style={{ color: 'var(--color-green)' }} />
                {STORE_INFO.phone}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={15} style={{ color: 'var(--color-green)' }} />
                {STORE_INFO.addressShort}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
