import React from 'react';
import { Award, CheckCircle2, Clock } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { PHARMACIST_INFO, STORE_INFO } from '../data/pharmacyData';

export const PharmacistPage: React.FC = () => {
  return (
    <div>
      <PageBanner
        title="Registered Pharmacist"
        subtitle="Qualified. Experienced. Dedicated."
      />

      <section style={{ padding: '36px 0 56px' }}>
        <div className="container">
          <div
            className="card"
            style={{
              padding: '28px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '32px',
              alignItems: 'center',
            }}
          >
            {/* Left: Pharmacist Portrait */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '340px',
                  aspectRatio: '4 / 3',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-light-grey)',
                }}
              >
                <img
                  src="/images/dr-rohan-sharma.jpg"
                  alt={PHARMACIST_INFO.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                  }}
                />
              </div>
            </div>

            {/* Right: Credentials */}
            <div>
              <h2 className="text-h2" style={{ color: 'var(--color-navy)' }}>
                {PHARMACIST_INFO.name}
              </h2>
              <p
                className="text-small"
                style={{
                  color: 'var(--color-green)',
                  fontWeight: 600,
                  marginTop: '4px',
                  marginBottom: '20px',
                }}
              >
                Chief Registered Pharmacist
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <div className="text-small" style={{ color: 'var(--color-text-muted)' }}>
                    Registration Number
                  </div>
                  <div
                    className="text-body tabular"
                    style={{ fontWeight: 600, color: 'var(--color-text)' }}
                  >
                    {PHARMACIST_INFO.registrationNumber}
                  </div>
                </div>

                <div>
                  <div className="text-small" style={{ color: 'var(--color-text-muted)' }}>
                    Qualification
                  </div>
                  <div className="text-body" style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                    {PHARMACIST_INFO.qualification}
                  </div>
                </div>

                <div>
                  <div className="text-small" style={{ color: 'var(--color-text-muted)' }}>
                    Registration Authority
                  </div>
                  <div className="text-body" style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                    {PHARMACIST_INFO.authority}
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: '1px solid var(--color-border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px',
                  fontSize: '13px',
                  color: 'var(--color-text-muted)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Award size={16} style={{ color: 'var(--color-green)' }} />
                  {PHARMACIST_INFO.experience}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Clock size={16} style={{ color: 'var(--color-green)' }} />
                  {STORE_INFO.hoursWeekday}
                </span>
              </div>
            </div>
          </div>

          {/* Green Verification Banner */}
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
            <span>{PHARMACIST_INFO.availabilityNote}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
