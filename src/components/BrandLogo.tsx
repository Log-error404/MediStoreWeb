import React from 'react';

interface BrandLogoProps {
  variant?: 'default' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'default',
  showTagline = false,
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 30 : size === 'lg' ? 44 : 36;
  const titleSize = size === 'sm' ? '16px' : size === 'lg' ? '22px' : '18px';
  const subSize = size === 'sm' ? '11px' : size === 'lg' ? '14px' : '12px';

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Medical Cross */}
        <path
          d="M19 6C19 4.89543 19.8954 4 21 4H27C28.1046 4 29 4.89543 29 6V19H42C43.1046 19 44 19.8954 44 21V27C44 28.1046 43.1046 29 42 29H29V42C29 43.1046 28.1046 44 27 44H21C19.8954 44 19 43.1046 19 42V29H6C4.89543 29 4 28.1046 4 27V21C4 19.8954 4.89543 19 6 19H19V6Z"
          fill={isLight ? '#22A06B' : '#16865B'}
        />
        {/* Subtle Leaf Accent */}
        <path
          d="M29 19C33.5 14.5 39 14.5 41 16.5C39 19 35 21.5 29 21.5V19Z"
          fill={isLight ? '#8FE3BE' : '#5FD3A2'}
        />
      </svg>

      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span
          style={{
            fontSize: titleSize,
            fontWeight: 700,
            color: isLight ? '#FFFFFF' : '#15365C',
            letterSpacing: '-0.015em',
          }}
        >
          Aarogya
        </span>
        <span
          style={{
            fontSize: subSize,
            fontWeight: 600,
            color: isLight ? '#6EE7B7' : '#16865B',
            marginTop: '1px',
          }}
        >
          Medical Store
        </span>
        {showTagline && (
          <span
            style={{
              fontSize: '11px',
              fontWeight: 400,
              color: isLight ? 'rgba(255,255,255,0.78)' : '#5A6572',
              marginTop: '3px',
            }}
          >
            Your Health, Our Priority
          </span>
        )}
      </div>
    </div>
  );
};
