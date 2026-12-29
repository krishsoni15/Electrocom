import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'hero' | 'icon';
  className?: string;
}

export function BrandLogo({ variant = 'light', className = '' }: BrandLogoProps) {
  const isWhite = variant === 'dark' || variant === 'hero';

  if (variant === 'icon') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        className={`h-8 w-8 shrink-0 ${className}`}
        role="img"
        aria-label="Electrocom EC Monogram"
      >
        <rect width="64" height="64" rx="12" fill="#091B36" />
        <path d="M16 18H37V23.5H22V29H34V34.5H22V40.5H37V46H16V18Z" fill="#FFFFFF" />
        <rect x="40" y="18" width="8" height="5.5" fill="#F5B841" />
        <rect x="40" y="40.5" width="8" height="5.5" fill="#F5B841" />
        <rect x="42" y="29" width="6" height="5.5" rx="1" fill="#F5B841" />
      </svg>
    );
  }

  return (
    <span className={`inline-flex items-center select-none whitespace-nowrap ${className}`}>
      <img
        src="/electrocom/logos/electrocom-official.png"
        alt="ELECTROCOM"
        className={`h-[26px] w-auto object-contain sm:h-[30px] ${isWhite ? 'brightness-0 invert drop-shadow-[0_1px_8px_rgba(6,24,48,0.5)]' : ''}`}
      />
    </span>
  );
}
