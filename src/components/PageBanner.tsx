import React from 'react';

interface PageBannerProps {
  title: string;
  subtitle: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({ title, subtitle }) => {
  return (
    <section
      style={{
        background: 'linear-gradient(125deg, #15365C 0%, #1C4778 65%, #165B63 100%)',
        color: '#FFFFFF',
        padding: '40px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle geometric medical cross & capsule accent on the right */}
      <svg
        aria-hidden="true"
        width="360"
        height="180"
        viewBox="0 0 360 180"
        fill="none"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          height: '100%',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        <rect x="210" y="24" width="84" height="32" rx="16" transform="rotate(-18 210 24)" fill="#FFFFFF" />
        <rect x="260" y="88" width="96" height="34" rx="17" transform="rotate(14 260 88)" fill="#6EE7B7" />
        <path
          d="M150 40H168V64H192V82H168V106H150V82H126V64H150V40Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <h1 className="text-h1" style={{ color: '#FFFFFF' }}>
          {title}
        </h1>
        <p
          className="text-body"
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            marginTop: '6px',
          }}
        >
          {subtitle}
        </p>
      </div>
    </section>
  );
};
