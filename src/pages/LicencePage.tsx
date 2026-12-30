import React from 'react';
import { CheckCircle2, Shield } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { LICENCE_INFO } from '../data/pharmacyData';

const LICENCE_ROWS = [
  { label: 'Licence Number', value: LICENCE_INFO.number },
  { label: 'Licence Holder', value: LICENCE_INFO.holder },
  { label: 'Licence Type', value: LICENCE_INFO.type },
  { label: 'Licensed Address', value: LICENCE_INFO.address },
  { label: 'Validity', value: LICENCE_INFO.validity },
];

export const LicencePage: React.FC = () => {
  return (
    <div>
      <PageBanner
        title="Pharmacy Licence Details"
        subtitle="Government Approved & Licensed"
      />

      <section style={{ padding: '36px 0 56px' }}>
        <div className="container">
          <div
            className="card"
            style={{
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '32px',
              alignItems: 'center',
            }}
          >
            {/* Left: Licence Table */}
            <div>
              <h2 className="text-h2" style={{ color: 'var(--color-navy)', marginBottom: '18px' }}>
                Licence Information
              </h2>

              <div style={{ borderTop: '1px solid var(--color-border)' }}>
                {LICENCE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '150px 1fr',
                      gap: '12px',
                      padding: '13px 0',
                      borderBottom: '1px solid var(--color-border)',
                      fontSize: '14px',
                    }}
                  >
                    <span style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>
                      {row.label}
                    </span>
                    <span
                      className="tabular"
                      style={{ color: 'var(--color-text)', fontWeight: 600 }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Official Drug Licence Certificate Card */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '320px',
                  backgroundColor: '#FCFBF7',
                  border: '2px solid #D8CFC0',
                  borderRadius: '10px',
                  padding: '22px 20px',
                  boxShadow: '0 6px 18px rgba(21, 54, 92, 0.08)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    margin: '0 auto 10px',
                    borderRadius: '50%',
                    backgroundColor: '#F3EFE4',
                    border: '1px solid #D8CFC0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8B6F32',
                  }}
                >
                  <Shield size={22} />
                </div>
                <div
                  style={{
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#6B6253',
                    fontWeight: 600,
                  }}
                >
                  Govt. of NCT of Delhi • Drugs Control Dept.
                </div>
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 700,
                    color: '#2C2418',
                    marginTop: '6px',
                    marginBottom: '14px',
                    fontFamily: 'Georgia, serif',
                  }}
                >
                  Drug Licence
                </h3>

                <div
                  style={{
                    textAlign: 'left',
                    fontSize: '12px',
                    lineHeight: '19px',
                    color: '#3F3A32',
                    borderTop: '1px dashed #D8CFC0',
                    borderBottom: '1px dashed #D8CFC0',
                    padding: '12px 0',
                  }}
                >
                  <div>
                    <strong>Form 20 / 21</strong> — Retail Sale of Drugs
                  </div>
                  <div className="tabular" style={{ marginTop: '4px' }}>
                    <strong>Reg. No:</strong> {LICENCE_INFO.number}
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <strong>Firm:</strong> {LICENCE_INFO.holder}
                  </div>
                  <div className="tabular" style={{ marginTop: '4px' }}>
                    <strong>Valid Thru:</strong> 31 Dec 2030
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '14px',
                    fontSize: '11px',
                    color: '#6B6253',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '999px',
                      border: '1px solid #16865B',
                      color: '#16865B',
                      fontWeight: 600,
                    }}
                  >
                    Verified Active
                  </span>
                  <span>Licensing Authority</span>
                </div>
              </div>
            </div>
          </div>

          {/* Compliance Banner */}
          <div
            style={{
              marginTop: '20px',
              backgroundColor: 'var(--color-green-soft)',
              border: '1px solid #B7E4CE',
              borderRadius: 'var(--radius-md)',
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: '#0F5132',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            <CheckCircle2 size={20} style={{ color: 'var(--color-green)', flexShrink: 0 }} />
            <span>{LICENCE_INFO.actNotice}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
