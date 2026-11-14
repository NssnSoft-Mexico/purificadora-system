import React from 'react';
import { TrackerStep } from '../types/puragota';

interface JugIllustrationProps {
  variant: 'clasica' | 'alcalina' | 'baja_sodio' | 'nuevo_envase' | 'pack_familiar' | 'epura_bonafont';
  className?: string;
}

export const PuraGotaLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 3C20 3 7.5 16.4 7.5 24.8C7.5 31.7 13.1 37 20 37C26.9 37 32.5 31.7 32.5 24.8C32.5 16.4 20 3 20 3Z"
      fill="url(#puragotaDropGrad)"
    />
    <path
      d="M14.2 24.2C14.2 27.6 16.8 30.5 20.2 30.8"
      stroke="#FFFFFF"
      strokeWidth="2.6"
      strokeLinecap="round"
      opacity="0.88"
    />
    <circle cx="24.5" cy="18.5" r="2.2" fill="#FFFFFF" opacity="0.65" />
    <defs>
      <linearGradient id="puragotaDropGrad" x1="11" y1="6" x2="31" y2="35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#22D3EE" />
        <stop offset="0.55" stopColor="#06B6D4" />
        <stop offset="1" stopColor="#0284C7" />
      </linearGradient>
    </defs>
  </svg>
);

export const GarrafonIllustration: React.FC<JugIllustrationProps> = ({ variant, className = 'w-28 h-28' }) => {
  const palette = {
    clasica: {
      body: '#38BDF8',
      bodyDark: '#0284C7',
      cap: '#06B6D4',
      water: '#BAE6FD',
      accent: '#00687A',
    },
    alcalina: {
      body: '#2DD4BF',
      bodyDark: '#0D9488',
      cap: '#00687A',
      water: '#99F6E4',
      accent: '#0F766E',
    },
    baja_sodio: {
      body: '#60A5FA',
      bodyDark: '#006398',
      cap: '#0284C7',
      water: '#DBEAFE',
      accent: '#1E40AF',
    },
    nuevo_envase: {
      body: '#22D3EE',
      bodyDark: '#0891B2',
      cap: '#F97316',
      water: '#CFFAFE',
      accent: '#9D4300',
    },
    pack_familiar: {
      body: '#06B6D4',
      bodyDark: '#0284C7',
      cap: '#F97316',
      water: '#A5F3FC',
      accent: '#004E5C',
    },
    epura_bonafont: {
      body: '#4FAEF4',
      bodyDark: '#0284C7',
      cap: '#006398',
      water: '#CCE5FF',
      accent: '#004063',
    },
  }[variant];

  if (variant === 'pack_familiar') {
    return (
      <svg viewBox="0 0 140 120" fill="none" className={className} aria-hidden="true">
        {/* Back left jug */}
        <g transform="translate(8, 12) scale(0.72)">
          <rect x="28" y="6" width="24" height="10" rx="4" fill={palette.cap} />
          <path d="M24 22C24 17 29 15 40 15C51 15 56 17 56 22L64 36C66 40 67 44 67 49V96C67 104 61 110 53 110H27C19 110 13 104 13 96V49C13 44 14 40 16 36L24 22Z" fill={palette.water} stroke={palette.bodyDark} strokeWidth="2.5" />
          <path d="M15 62C25 58 35 66 45 62C55 58 60 63 65 61V96C65 103 60 108 53 108H27C20 108 15 103 15 96V62Z" fill={palette.body} opacity="0.55" />
        </g>
        {/* Back right jug */}
        <g transform="translate(74, 12) scale(0.72)">
          <rect x="28" y="6" width="24" height="10" rx="4" fill={palette.cap} />
          <path d="M24 22C24 17 29 15 40 15C51 15 56 17 56 22L64 36C66 40 67 44 67 49V96C67 104 61 110 53 110H27C19 110 13 104 13 96V49C13 44 14 40 16 36L24 22Z" fill={palette.water} stroke={palette.bodyDark} strokeWidth="2.5" />
          <path d="M15 62C25 58 35 66 45 62C55 58 60 63 65 61V96C65 103 60 108 53 108H27C20 108 15 103 15 96V62Z" fill={palette.body} opacity="0.55" />
        </g>
        {/* Center front jug */}
        <g transform="translate(36, 14) scale(0.85)">
          <rect x="28" y="4" width="24" height="11" rx="4.5" fill="#F97316" />
          <path d="M24 22C24 17 29 15 40 15C51 15 56 17 56 22L64 36C66 40 67 44 67 49V96C67 104 61 110 53 110H27C19 110 13 104 13 96V49C13 44 14 40 16 36L24 22Z" fill="#ECFEFF" stroke={palette.bodyDark} strokeWidth="2.8" />
          <path d="M15 56C25 52 35 60 45 56C55 52 60 57 65 55V96C65 103 60 108 53 108H27C20 108 15 103 15 96V56Z" fill={palette.body} opacity="0.78" />
          <rect x="23" y="64" width="34" height="20" rx="10" fill="#FFFFFF" opacity="0.92" />
          <text x="40" y="78" textAnchor="middle" fill={palette.accent} fontSize="11" fontWeight="800" fontFamily="Bricolage Grotesque, sans-serif">3×20L</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Soft bottom surface shadow */}
      <ellipse cx="60" cy="109" rx="28" ry="5" fill="#06B6D4" opacity="0.18" />

      {/* Ergonomic neck & cap */}
      <rect x="47" y="10" width="26" height="11" rx="4.5" fill={palette.cap} />
      <rect x="44" y="19" width="32" height="5" rx="2.5" fill={palette.bodyDark} />

      {/* Main 20L polycarbonate body */}
      <path
        d="M45 24H75L85 38C88 42 90 47 90 53V93C90 101.5 83 108 74.5 108H45.5C37 108 30 101.5 30 93V53C30 47 32 42 35 38L45 24Z"
        fill="#FFFFFF"
        stroke={palette.bodyDark}
        strokeWidth="2.6"
      />

      {/* Water fill wave */}
      <path
        d="M32 54C41 49 51 58 60 54C69 50 79 57 88 53V93C88 100.2 82 106 74.5 106H45.5C38 106 32 100.2 32 93V54Z"
        fill={palette.water}
      />
      <path
        d="M32 65C43 61 52 69 62 65C72 61 81 67 88 64V93C88 100.2 82 106 74.5 106H45.5C38 106 32 100.2 32 93V65Z"
        fill={palette.body}
        opacity="0.72"
      />

      {/* Molded grip ribs */}
      <path d="M33 46H43" stroke={palette.bodyDark} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <path d="M77 46H87" stroke={palette.bodyDark} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      <path d="M33 86H41" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />

      {/* Glossy vertical refraction highlight */}
      <path d="M39 39V80" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.6" />

      {/* Central label badge inside jug */}
      <rect x="41" y="64" width="38" height="22" rx="11" fill="#FFFFFF" opacity="0.94" />
      <text
        x="60"
        y="78.5"
        textAnchor="middle"
        fill={palette.accent}
        fontSize="11.5"
        fontWeight="800"
        fontFamily="Bricolage Grotesque, sans-serif"
      >
        {variant === 'alcalina' ? 'pH 8.5' : variant === 'baja_sodio' ? '0 Na+' : '20 L'}
      </text>

      {/* Handle cutout for nuevo_envase */}
      {variant === 'nuevo_envase' && (
        <rect x="78" y="49" width="6" height="20" rx="3" fill="#ECFEFF" stroke={palette.bodyDark} strokeWidth="2" />
      )}
    </svg>
  );
};

export const CourierAvatar: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#CFFAFE" />
    <path d="M12 58C15 46 23 42 32 42C41 42 49 46 52 58" fill="#06B6D4" />
    <path d="M25 42L32 48L39 42" fill="#0284C7" />
    <circle cx="32" cy="27" r="11" fill="#FDBA74" />
    <path d="M21 24C21 17 26 13 32 13C38 13 43 17 43 24H21Z" fill="#0284C7" />
    <rect x="20" y="22" width="25" height="4" rx="2" fill="#006398" />
    <circle cx="28.5" cy="28" r="1.4" fill="#0F172A" />
    <circle cx="35.5" cy="28" r="1.4" fill="#0F172A" />
    <path d="M29 32.5C30.5 34 33.5 34 35 32.5" stroke="#9D4300" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const UrbanDeliveryMap: React.FC<{ step: TrackerStep }> = ({ step }) => {
  // Position of courier van along route
  const truckPos =
    step === TrackerStep.CONFIRMADO
      ? { x: 64, y: 152 }
      : step === TrackerStep.GARRAFONERA
      ? { x: 118, y: 124 }
      : step === TrackerStep.EN_CAMINO
      ? { x: 245, y: 84 }
      : { x: 344, y: 54 };

  return (
    <div className="relative w-full h-56 sm:h-64 rounded-[28px] overflow-hidden bg-[#ECFEFF] border border-[#06B6D4]/20">
      <svg viewBox="0 0 420 210" fill="none" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        {/* Background city blocks */}
        <rect width="420" height="210" fill="#F0FDFA" />
        <rect x="18" y="16" width="84" height="58" rx="14" fill="#E0F2FE" opacity="0.65" />
        <rect x="120" y="14" width="110" height="52" rx="14" fill="#E2E8F0" opacity="0.55" />
        <rect x="250" y="18" width="150" height="44" rx="14" fill="#E0F2FE" opacity="0.5" />
        <rect x="22" y="92" width="96" height="96" rx="16" fill="#E2E8F0" opacity="0.55" />
        <rect x="136" y="88" width="118" height="46" rx="14" fill="#CCFBF1" opacity="0.7" />
        <rect x="136" y="148" width="118" height="44" rx="14" fill="#E0F2FE" opacity="0.65" />
        <rect x="272" y="96" width="126" height="92" rx="16" fill="#E2E8F0" opacity="0.5" />

        {/* Urban streets */}
        <path d="M0 80H420" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M0 140H420" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M112 0V210" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M262 0V210" stroke="#FFFFFF" strokeWidth="12" />

        {/* Street labels */}
        <text x="145" y="83" fill="#64748B" fontSize="9" fontWeight="700" fontFamily="DM Sans, sans-serif">
          AV. ÁLVARO OBREGÓN
        </text>
        <text x="278" y="143" fill="#64748B" fontSize="9" fontWeight="700" fontFamily="DM Sans, sans-serif">
          CALLE COLIMA
        </text>

        {/* Planned delivery route */}
        <path
          d="M64 152 L112 140 L112 80 L262 80 L344 54"
          stroke="#CBD5E1"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8 8"
        />

        {/* Completed route segment */}
        <path
          d={
            step === TrackerStep.CONFIRMADO
              ? 'M64 152 L64 152'
              : step === TrackerStep.GARRAFONERA
              ? 'M64 152 L112 140 L112 124'
              : step === TrackerStep.EN_CAMINO
              ? 'M64 152 L112 140 L112 80 L245 80'
              : 'M64 152 L112 140 L112 80 L262 80 L344 54'
          }
          stroke="#06B6D4"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Purificadora origin pin */}
        <circle cx="64" cy="152" r="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <path d="M64 144C64 144 58 150.5 58 154C58 157.3 60.7 160 64 160C67.3 160 70 157.3 70 154C70 150.5 64 144 64 144Z" fill="#0284C7" />

        {/* Destination home pin */}
        <circle cx="344" cy="54" r="16" fill="#FFEDD5" />
        <circle cx="344" cy="54" r="10" fill="#F97316" />
        <circle cx="344" cy="54" r="4" fill="#FFFFFF" />

        {/* Live Courier Van marker */}
        <g transform={`translate(${truckPos.x - 18}, ${truckPos.y - 18})`} className="transition-all duration-500">
          <circle cx="18" cy="18" r="22" fill="#06B6D4" opacity="0.22" />
          <circle cx="18" cy="18" r="15" fill="#00687A" stroke="#FFFFFF" strokeWidth="3" />
          <path
            d="M11 16H21V21H11V16ZM21 17.5H24.2L25.5 19.5V21H21V17.5Z"
            fill="#FFFFFF"
          />
          <circle cx="14" cy="22" r="1.6" fill="#4CD7F6" />
          <circle cx="23" cy="22" r="1.6" fill="#4CD7F6" />
        </g>
      </svg>

      {/* Map legend overlay */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md shadow-level-1 border border-[#06B6D4]/20 text-xs">
        <span className="font-medium text-[#0F172A] truncate">
          {step === TrackerStep.ENTREGADO
            ? 'Entregado en Colima 184, Roma Norte'
            : 'Ruta activa · Planta Condesa → Roma Norte'}
        </span>
        <span className="font-display font-bold text-[#0284C7] whitespace-nowrap shrink-0 tabular-nums">
          {step === TrackerStep.ENTREGADO ? 'Completado' : '1.4 km'}
        </span>
      </div>
    </div>
  );
};
