import { useState } from 'react';
import { barbershopConfig } from '../config/barbershop';

interface IconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1.1 1.4 1.8 1.8.2.1.4.1.5 0l.5-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.3.4-2.1.1-1.3-.4-2.8-1.4-3.8-2.4-1-1-2-2.5-2.4-3.8-.3-.8-.2-1.6.1-2.1Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function AiIntelligenceIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3v3" />
      <path d="M12 18v3" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
      <path d="m12 7.5 1.35 3.15L16.5 12l-3.15 1.35L12 16.5l-1.35-3.15L7.5 12l3.15-1.35L12 7.5Z" />
    </svg>
  );
}

interface BrandLogoProps {
  size?: 'header' | 'footer';
}

export function BrandLogo({ size = 'header' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const logoUrl = barbershopConfig.logoUrl.trim();

  if (logoUrl && !imageFailed) {
    return (
      <img
        src={logoUrl}
        alt={barbershopConfig.brandName}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={
          size === 'header'
            ? 'h-48 sm:h-56 w-auto object-contain mx-auto -my-10 sm:-my-12 bg-black select-none'
            : 'h-32 sm:h-36 w-auto object-contain mx-auto -my-7 sm:-my-8 bg-black select-none'
        }
      />
    );
  }

  const isHeader = size === 'header';

  return (
    <div className="inline-flex flex-col items-center justify-center select-none">
      <div className="flex items-center gap-3.5">
        <span
          aria-hidden="true"
          className={`h-[1px] bg-gradient-to-r from-transparent to-zinc-600 ${
            isHeader ? 'w-7 sm:w-10' : 'w-5'
          }`}
        />
        <span
          className={`font-display font-bold tracking-[0.26em] text-white uppercase ${
            isHeader ? 'text-lg sm:text-xl' : 'text-xs sm:text-sm'
          }`}
        >
          CARLÃO
        </span>
        <span
          aria-hidden="true"
          className={`h-[1px] bg-gradient-to-l from-transparent to-zinc-600 ${
            isHeader ? 'w-7 sm:w-10' : 'w-5'
          }`}
        />
      </div>
      <span
        className={`font-sans font-medium tracking-[0.44em] text-zinc-400 uppercase mt-1.5 pl-[0.44em] ${
          isHeader ? 'text-[10px] sm:text-[11px]' : 'text-[9px]'
        }`}
      >
        BARBEIRO
      </span>
    </div>
  );
}
