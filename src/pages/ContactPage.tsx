import React, { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { STORE_INFO } from '../data/pharmacyData';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !message.trim()) {
      setError('Please fill in your name, mobile number, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setName('');
    setMobile('');
    setMessage('');
  };

  return (
    <div>
      <PageBanner title="Contact Us" subtitle="We're Here to Help" />

      <section style={{ padding: '36px 0 56px' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '24px',
              alignItems: 'start',
            }}
          >
            {/* Left Column: Store Contact Info */}
            <div className="card" style={{ padding: '28px' }}>
              <h2 className="text-h2" style={{ color: 'var(--color-navy)', marginBottom: '20px' }}>
                Store Information
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-green-soft)',
                      color: 'var(--color-green)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>Our Address</div>
                    <div className="text-small" style={{ color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {STORE_INFO.addressFull}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-green-soft)',
                      color: 'var(--color-green)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>Phone</div>
                    <a
                      href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-small tabular"
                      style={{ color: 'var(--color-text-muted)', marginTop: '2px', display: 'inline-block' }}
                    >
                      {STORE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-green-soft)',
                      color: 'var(--color-green)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>Email</div>
                    <a
                      href={`mailto:${STORE_INFO.email}`}
                      className="text-small"
                      style={{ color: 'var(--color-text-muted)', marginTop: '2px', display: 'inline-block' }}
                    >
                      {STORE_INFO.email}
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-green-soft)',
                      color: 'var(--color-green)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: 'var(--color-navy)' }}>Operating Hours</div>
                    <div className="text-small tabular" style={{ color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {STORE_INFO.hoursWeekday}
                    </div>
                    <div className="text-small tabular" style={{ color: 'var(--color-text-muted)' }}>
                      {STORE_INFO.hoursSunday}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Map + Message Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Clean Neighborhood Map Card */}
              <div className="card" style={{ overflow: 'hidden' }}>
                <div style={{ position: 'relative', backgroundColor: '#E9F0EC' }}>
                  <svg
                    viewBox="0 0 540 210"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{ width: '100%', height: 'auto', display: 'block' }}
                    aria-label="Map showing 123 Health Park, New Delhi"
                  >
                    <rect width="540" height="210" fill="#EDF3EF" />
                    {/* Park Green Zone */}
                    <rect x="30" y="25" width="130" height="80" rx="8" fill="#D5EBDC" />
                    <rect x="360" y="110" width="140" height="75" rx="8" fill="#D5EBDC" />
                    {/* Roads */}
                    <path d="M0 95H540" stroke="#FFFFFF" strokeWidth="14" />
                    <path d="M0 155H540" stroke="#FFFFFF" strokeWidth="10" />
                    <path d="M190 0V210" stroke="#FFFFFF" strokeWidth="12" />
                    <path d="M335 0V210" stroke="#FFFFFF" strokeWidth="14" />
                    {/* Road Center Lines */}
                    <path d="M0 95H540" stroke="#D1D9E0" strokeWidth="1.5" strokeDasharray="6 6" />
                    <path d="M335 0V210" stroke="#D1D9E0" strokeWidth="1.5" strokeDasharray="6 6" />
                    {/* Labels */}
                    <text x="52" y="70" fill="#4B6B58" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
                      Health Park
                    </text>
                    <text x="206" y="88" fill="#68737F" fontSize="10" fontFamily="Inter, sans-serif">
                      Aarogya Marg
                    </text>
                    {/* Location Pin */}
                    <circle cx="268" cy="95" r="22" fill="#DC2626" opacity="0.16" />
                    <path
                      d="M268 58C258.6 58 251 65.6 251 75C251 87.8 268 104 268 104C268 104 285 87.8 285 75C285 65.6 277.4 58 268 58Z"
                      fill="#DC2626"
                    />
                    <circle cx="268" cy="75" r="6" fill="#FFFFFF" />
                    {/* Pin Tooltip */}
                    <rect x="292" y="60" width="174" height="32" rx="6" fill="#15365C" />
                    <text x="303" y="80" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
                      Aarogya Medical Store
                    </text>
                  </svg>
                </div>
                <div
                  style={{
                    padding: '10px 16px',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                  }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>{STORE_INFO.addressFull}</span>
                  <a
                    href="https://maps.google.com/?q=123+Health+Park+New+Delhi"
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: 'var(--color-green)',
                      fontWeight: 600,
                    }}
                  >
                    Open in Maps <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              {/* Send Us a Message */}
              <div className="card" style={{ padding: '24px' }}>
                <h3 className="text-h3" style={{ color: 'var(--color-navy)', marginBottom: '14px' }}>
                  Send Us a Message
                </h3>

                {submitted && (
                  <div
                    style={{
                      marginBottom: '16px',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--color-green-soft)',
                      border: '1px solid #B7E4CE',
                      color: '#0F5132',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <CheckCircle2 size={18} style={{ color: 'var(--color-green)', flexShrink: 0 }} />
                    <span>Thank you! We received your message and will call you back shortly.</span>
                  </div>
                )}

                {error && (
                  <div
                    style={{
                      marginBottom: '14px',
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--status-out-bg)',
                      color: 'var(--status-out-text)',
                      fontSize: '13px',
                      fontWeight: 500,
                    }}
                  >
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your Name"
                      className="input-field"
                      aria-label="Your Name"
                    />
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number"
                      className="input-field"
                      aria-label="Mobile Number"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your Message (medicine inquiry, refill, or hospital order)..."
                    className="textarea-field"
                    aria-label="Your Message"
                  />

                  <div>
                    <button type="submit" className="btn btn-secondary">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
