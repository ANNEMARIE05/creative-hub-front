import React from 'react';
import { CountryCode } from '../data/creativhubData';

interface CountryFlagProps {
  code: CountryCode;
  size?: 'xs' | 'sm' | 'lg';
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({
  code,
  size = 'sm',
  className = '',
}) => {
  const dims =
    size === 'xs'
      ? 'w-4 h-3 rounded-[2px]'
      : size === 'lg'
        ? 'w-12 h-8 rounded-[5px]'
        : 'w-5 h-3.5 rounded-[3px]';

  if (code === 'CI') {
    return (
      <svg viewBox="0 0 36 24" className={`${dims} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`} aria-label="Drapeau Côte d'Ivoire">
        <rect width="12" height="24" fill="#F77F00" />
        <rect x="12" width="12" height="24" fill="#FFFFFF" />
        <rect x="24" width="12" height="24" fill="#009E60" />
      </svg>
    );
  }

  if (code === 'SN') {
    return (
      <svg viewBox="0 0 36 24" className={`${dims} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`} aria-label="Drapeau Sénégal">
        <rect width="12" height="24" fill="#00853F" />
        <rect x="12" width="12" height="24" fill="#FDEF42" />
        <rect x="24" width="12" height="24" fill="#E31B23" />
        <polygon
          points="18,8.5 19.1,11.8 22.5,11.8 19.7,13.8 20.8,17 18,15 15.2,17 16.3,13.8 13.5,11.8 16.9,11.8"
          fill="#00853F"
        />
      </svg>
    );
  }

  if (code === 'CM') {
    return (
      <svg viewBox="0 0 36 24" className={`${dims} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`} aria-label="Drapeau Cameroun">
        <rect width="12" height="24" fill="#007A5E" />
        <rect x="12" width="12" height="24" fill="#CE1126" />
        <rect x="24" width="12" height="24" fill="#FCD116" />
        <polygon
          points="18,8.5 19.1,11.8 22.5,11.8 19.7,13.8 20.8,17 18,15 15.2,17 16.3,13.8 13.5,11.8 16.9,11.8"
          fill="#FCD116"
        />
      </svg>
    );
  }

  if (code === 'BJ') {
    return (
      <svg viewBox="0 0 36 24" className={`${dims} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`} aria-label="Drapeau Bénin">
        <rect width="14" height="24" fill="#008751" />
        <rect x="14" width="22" height="12" fill="#FCD116" />
        <rect x="14" y="12" width="22" height="12" fill="#E8112D" />
      </svg>
    );
  }

  // Burkina Faso (BF) & default
  return (
    <svg viewBox="0 0 36 24" className={`${dims} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.08)] ${className}`} aria-label="Drapeau Burkina Faso">
      <rect width="36" height="12" fill="#EF2B2D" />
      <rect y="12" width="36" height="12" fill="#009E49" />
      <polygon
        points="18,7.6 19.2,11.1 22.9,11.1 19.9,13.2 21,16.7 18,14.6 15,16.7 16.1,13.2 13.1,11.1 16.8,11.1"
        fill="#FCD116"
      />
    </svg>
  );
};
