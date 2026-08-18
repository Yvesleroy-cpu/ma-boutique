import React from 'react';

interface PaymentLogoProps {
  type: 'wave' | 'orange_money' | 'mtn_momo' | 'visa_mastercard' | 'visa' | 'mastercard';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const WaveLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Wave Cyan Background */}
    <rect width="100" height="100" rx="20" fill="#1DC4FF" />
    {/* Penguin Body */}
    <ellipse cx="50" cy="56" rx="24" ry="28" fill="#1E293B" />
    {/* Penguin White Belly */}
    <ellipse cx="50" cy="59" rx="16" ry="21" fill="#FFFFFF" />
    {/* Penguin Head */}
    <circle cx="50" cy="34" r="18" fill="#1E293B" />
    {/* White Eye Patch */}
    <ellipse cx="44" cy="32" rx="4" ry="5" fill="#FFFFFF" />
    <ellipse cx="56" cy="32" rx="4" ry="5" fill="#FFFFFF" />
    <circle cx="44" cy="32" r="2.2" fill="#0F172A" />
    <circle cx="56" cy="32" r="2.2" fill="#0F172A" />
    {/* Beak */}
    <polygon points="50,36 44,43 56,43" fill="#F59E0B" />
    {/* Flippers */}
    <ellipse cx="26" cy="56" rx="5" ry="12" transform="rotate(-15 26 56)" fill="#1E293B" />
    <ellipse cx="74" cy="56" rx="5" ry="12" transform="rotate(15 74 56)" fill="#1E293B" />
    {/* Feet */}
    <ellipse cx="42" cy="85" rx="7" ry="3.5" fill="#F59E0B" />
    <ellipse cx="58" cy="85" rx="7" ry="3.5" fill="#F59E0B" />
  </svg>
);

export const OrangeMoneyLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Orange Brand Square */}
    <rect width="100" height="100" rx="20" fill="#FF7900" />
    {/* "om" typographic mark / Orange logo */}
    <text
      x="50%"
      y="48%"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#FFFFFF"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontWeight="900"
      fontSize="30"
      letterSpacing="-0.5"
    >
      om
    </text>
    <rect x="22" y="68" width="56" height="7" rx="3.5" fill="#000000" />
  </svg>
);

export const MtnMoMoLogo: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* MTN Yellow Background */}
    <rect width="100" height="100" rx="20" fill="#FFCC00" />
    {/* Inner blue oval border */}
    <ellipse cx="50" cy="36" rx="34" ry="20" stroke="#002B49" strokeWidth="4" fill="none" />
    <text
      x="50%"
      y="38%"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#002B49"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontWeight="900"
      fontSize="17"
      letterSpacing="1"
    >
      MTN
    </text>
    <rect x="20" y="64" width="60" height="20" rx="10" fill="#002B49" />
    <text
      x="50%"
      y="75%"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#FFCC00"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontWeight="900"
      fontSize="12"
      letterSpacing="0.5"
    >
      MoMo
    </text>
  </svg>
);

export const VisaMastercardLogo: React.FC<{ className?: string }> = ({ className = "w-10 h-6" }) => (
  <svg
    viewBox="0 0 140 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Dark neutral card background */}
    <rect width="140" height="90" rx="16" fill="#18181B" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
    {/* Visa Wordmark */}
    <text
      x="36"
      y="51"
      textAnchor="middle"
      dominantBaseline="middle"
      fill="#FFFFFF"
      fontFamily="system-ui, -apple-system, sans-serif"
      fontWeight="900"
      fontSize="22"
      fontStyle="italic"
      letterSpacing="0.5"
    >
      VISA
    </text>
    {/* Gold tip on Visa */}
    <path d="M 12 37 L 21 37 L 16 52 Z" fill="#FBBF24" />
    {/* Divider line */}
    <line x1="68" y1="20" x2="68" y2="70" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
    {/* Mastercard Circles */}
    <circle cx="95" cy="45" r="17" fill="#EB001B" />
    <circle cx="115" cy="45" r="17" fill="#F79E1B" fillOpacity="0.88" />
  </svg>
);

export const PaymentLogoBadge: React.FC<PaymentLogoProps> = ({ type, className = "", size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-5 h-5',
    md: 'w-7 h-7',
    lg: 'w-9 h-9'
  };

  switch (type) {
    case 'wave':
      return <WaveLogo className={`${sizeClasses[size]} ${className}`} />;
    case 'orange_money':
      return <OrangeMoneyLogo className={`${sizeClasses[size]} ${className}`} />;
    case 'mtn_momo':
      return <MtnMoMoLogo className={`${sizeClasses[size]} ${className}`} />;
    case 'visa_mastercard':
    case 'visa':
    case 'mastercard':
      return <VisaMastercardLogo className={`w-11 h-7 ${className}`} />;
    default:
      return null;
  }
};
