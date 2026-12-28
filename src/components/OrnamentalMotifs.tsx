import React from 'react';

interface MotifProps {
  className?: string;
}

export const MehendiCrestLogo: React.FC<MotifProps> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 4C20 4 28 12.5 28 21.5C28 28 24.4 33.2 20 36C15.6 33.2 12 28 12 21.5C12 12.5 20 4 20 4Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M20 10.5C20 10.5 24 15.8 24 21.2C24 25.4 22.2 28.4 20 30.2C17.8 28.4 16 25.4 16 21.2C16 15.8 20 10.5 20 10.5Z"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.85"
    />
    <path
      d="M12.5 22C9 19.5 6 19.5 4.5 20.5C6.2 24.5 10.5 28.5 15.5 31"
      stroke="currentColor"
      strokeWidth="1.05"
    />
    <path
      d="M27.5 22C31 19.5 34 19.5 35.5 20.5C33.8 24.5 29.5 28.5 24.5 31"
      stroke="currentColor"
      strokeWidth="1.05"
    />
    <circle cx="20" cy="21" r="1.8" fill="currentColor" />
  </svg>
);

export const LotusDivider: React.FC<MotifProps> = ({ className = 'w-44 h-6' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-current opacity-30" />
    <svg viewBox="0 0 44 20" fill="none" className="w-10 h-5 shrink-0">
      <path
        d="M22 2C24.5 6 26 9.5 26 12.5C26 14.8 24.2 16.5 22 17.5C19.8 16.5 18 14.8 18 12.5C18 9.5 19.5 6 22 2Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M17.5 14C14.5 11.5 11 10.5 8 11C10.2 14.8 14.2 17 19.5 17.5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M26.5 14C29.5 11.5 33 10.5 36 11C33.8 14.8 29.8 17 24.5 17.5"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="22" cy="12" r="1.2" fill="currentColor" />
      <circle cx="4" cy="14" r="1" fill="currentColor" fillOpacity="0.65" />
      <circle cx="40" cy="14" r="1" fill="currentColor" fillOpacity="0.65" />
    </svg>
    <span className="h-px flex-1 bg-current opacity-30" />
  </div>
);

export const MandalaRing: React.FC<MotifProps> = ({ className = 'w-64 h-64' }) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="120" cy="120" r="110" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" />
    <circle cx="120" cy="120" r="94" stroke="currentColor" strokeWidth="0.7" />
    <circle cx="120" cy="120" r="76" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.8" />
    <circle cx="120" cy="120" r="52" stroke="currentColor" strokeWidth="0.7" />
    <circle cx="120" cy="120" r="24" stroke="currentColor" strokeWidth="0.6" />
    {Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * 30 * Math.PI) / 180;
      const x1 = 120 + Math.cos(angle) * 52;
      const y1 = 120 + Math.sin(angle) * 52;
      const x2 = 120 + Math.cos(angle) * 94;
      const y2 = 120 + Math.sin(angle) * 94;
      const cx = 120 + Math.cos(angle + Math.PI / 24) * 102;
      const cy = 120 + Math.sin(angle + Math.PI / 24) * 102;
      return (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.75" />
          <path
            d={`M ${120 + Math.cos(angle - 0.14) * 76} ${120 + Math.sin(angle - 0.14) * 76} Q ${cx} ${cy} ${120 + Math.cos(angle + 0.14) * 76} ${120 + Math.sin(angle + 0.14) * 76}`}
            stroke="currentColor"
            strokeWidth="0.65"
          />
          <circle
            cx={120 + Math.cos(angle) * 102}
            cy={120 + Math.sin(angle) * 102}
            r="1.4"
            fill="currentColor"
            fillOpacity="0.7"
          />
        </g>
      );
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const angle = (i * 45 * Math.PI) / 180;
      return (
        <circle
          key={`inner-${i}`}
          cx={120 + Math.cos(angle) * 38}
          cy={120 + Math.sin(angle) * 38}
          r="2.2"
          stroke="currentColor"
          strokeWidth="0.6"
        />
      );
    })}
  </svg>
);

export const PaisleyMotif: React.FC<MotifProps> = ({ className = 'w-16 h-20' }) => (
  <svg
    viewBox="0 0 80 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M42 8C24 20 14 42 18 66C21 82 34 92 48 90C62 88 70 76 68 62C66 47 52 40 46 28C43 21 44 13 42 8Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <path
      d="M41 24C31 33 26 48 29 63C31 73 39 80 48 79C56 78 60 70 59 61C58 51 47 46 43 37C41 32 41 28 41 24Z"
      stroke="currentColor"
      strokeWidth="0.65"
      strokeDasharray="2 3"
    />
    <circle cx="44" cy="64" r="7" stroke="currentColor" strokeWidth="0.7" />
    <circle cx="44" cy="64" r="2" fill="currentColor" fillOpacity="0.65" />
    <circle cx="42" cy="8" r="1.5" fill="currentColor" />
  </svg>
);
