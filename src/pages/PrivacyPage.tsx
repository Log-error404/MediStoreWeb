import React from 'react';
import { Lock } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { STORE_INFO } from '../data/pharmacyData';

const POLICY_SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'We collect personal information such as your name, phone number, and delivery address only when you voluntarily provide it to inquire about medicines or request a prescription refill.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'Your contact details are used solely to verify medicine availability, coordinate order pickups or local deliveries, and communicate with you regarding your pharmacy inquiries.',
  },
  {
    title: '3. Data Security',
    body: 'We implement appropriate physical and digital safeguards to protect your personal and prescription information from unauthorized access, disclosure, or misuse.',
  },
  {
    title: '4. Contact Us',
    body: `For any privacy-related queries or requests to update your contact details, please reach out to us at ${STORE_INFO.email} or call ${STORE_INFO.phone}.`,
  },
];

export const PrivacyPage: React.FC = () => {
  return (
    <div>
      <PageBanner title="Privacy Policy" subtitle="Your Privacy Matters" />

      <section style={{ padding: '36px 0 56px' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="card" style={{ padding: '32px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--color-light-grey)',
                border: '1px solid var(--color-border)',
                fontSize: '13px',
                color: 'var(--color-navy)',
                fontWeight: 600,
                marginBottom: '22px',
              }}
            >
              <Lock size={14} style={{ color: 'var(--color-green)' }} />
              Patient &amp; Customer Privacy Notice
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {POLICY_SECTIONS.map((sec) => (
                <div key={sec.title}>
                  <h2 className="text-h3" style={{ color: 'var(--color-navy)', marginBottom: '6px' }}>
                    {sec.title}
                  </h2>
                  <p className="text-body" style={{ color: 'var(--color-text-muted)' }}>
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <hr
              id="terms"
              style={{
                border: 'none',
                borderTop: '1px solid var(--color-border)',
                margin: '28px 0',
              }}
            />

            <div>
              <h2 className="text-h3" style={{ color: 'var(--color-navy)', marginBottom: '6px' }}>
                Terms of Use
              </h2>
              <p className="text-body" style={{ color: 'var(--color-text-muted)' }}>
                Medicine stock status and hospital price lists displayed on this website are
                for informational purposes. Prescription-only (Schedule H / H1) medicines
                are dispensed strictly against a valid registered medical practitioner’s
                prescription at our licensed counter.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
