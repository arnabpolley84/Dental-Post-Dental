import React from 'react';
import { TreatmentOption } from '../data/clinicData';

export function DentalPostLogo({
  lightText = false,
  compact = false,
}: {
  lightText?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2 min-[375px]:gap-2.5 shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-xl shrink-0 ${
          compact ? 'w-8 h-8 min-[375px]:w-9 min-[375px]:h-9' : 'w-10 h-10'
        } ${
          lightText
            ? 'bg-white/10 text-white border border-white/15'
            : 'bg-[#2C3145] text-white'
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className={compact ? 'w-4.5 h-4.5 min-[375px]:w-5 min-[375px]:h-5' : 'w-5.5 h-5.5'}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.2 6.5C8.1 6.5 6 9.1 6 12.6C6 15.8 7.5 18.8 8.7 22.3C9.4 24.4 10.1 26.2 11.4 26.2C12.6 26.2 13.1 24.3 13.8 22.1C14.4 20.3 15.1 19.3 16 19.3C16.9 19.3 17.6 20.3 18.2 22.1C18.9 24.3 19.4 26.2 20.6 26.2C21.9 26.2 22.6 24.4 23.3 22.3C24.5 18.8 26 15.8 26 12.6C26 9.1 23.9 6.5 20.8 6.5C18.9 6.5 17.5 7.4 16 8.3C14.5 7.4 13.1 6.5 11.2 6.5Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 10.8V15.2M13.8 13H18.2"
            stroke="#F54991"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap ${
          compact ? 'text-[12.5px] min-[375px]:text-[14px] xl:text-[16px]' : 'text-[16px]'
        } ${lightText ? 'text-white' : 'text-[#2C3145]'}`}
      >
        Dental Post Dental Clinic
      </span>
    </span>
  );
}

export function TreatmentCardVisual({
  visualKey,
  className = 'h-44',
}: {
  visualKey: TreatmentOption['visualKey'];
  className?: string;
}) {
  const renderArtwork = () => {
    switch (visualKey) {
      case 'consultation':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="50" fill="#FDF4F8" stroke="#F54991" strokeOpacity="0.25" strokeWidth="1.5" />
            <path
              d="M95 52C95 43.7 101.7 37 110 37H130C138.3 37 145 43.7 145 52V78C145 86.3 138.3 93 130 93H114L101 104V93H110C101.7 93 95 86.3 95 78V52Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M120 53V73M110 63H130" stroke="#D82D75" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="176" cy="48" r="14" fill="#2C3145" fillOpacity="0.06" stroke="#2C3145" strokeOpacity="0.3" strokeWidth="1.5" />
            <path d="M171 48L175 52L182 44" stroke="#D82D75" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        );
      case 'root-canal':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="50" fill="#F6F7FA" stroke="#2C3145" strokeOpacity="0.14" strokeWidth="1.5" />
            <path
              d="M101 34C91 34 84 43 84 54C84 65 90 75 94 89C97 99 99 108 104 108C109 108 111 97 114 87C116 80 118 77 120 77C122 77 124 80 126 87C129 97 131 108 136 108C141 108 143 99 146 89C150 75 156 65 156 54C156 43 149 34 139 34C132 34 126 38 120 42C114 38 108 34 101 34Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
            />
            <path
              d="M111 54C111 64 106 82 104 98M129 54C129 64 134 82 136 98"
              stroke="#D82D75"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="120" cy="52" r="5" fill="#FDF4F8" stroke="#D82D75" strokeWidth="2" />
          </svg>
        );
      case 'implants':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <rect x="65" y="76" width="110" height="36" rx="18" fill="#FDF4F8" />
            <path
              d="M104 34C104 28 110 24 120 24C130 24 136 28 136 34L133 56H107L104 34Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
            />
            <rect x="110" y="56" width="20" height="10" rx="2" fill="#D82D75" />
            <path
              d="M111 68H129L126 110C126 113 123 115 120 115C117 115 114 113 114 110L111 68Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2"
            />
            <path d="M112 76H128M112.5 85H127.5M113 94H127M114 103H126" stroke="#2C3145" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'whitening':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="50" fill="#FDF4F8" />
            <path
              d="M84 62C96 86 144 86 156 62"
              stroke="#2C3145"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M92 64C102 80 138 80 148 64"
              stroke="#D82D75"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M78 44L81 51L88 54L81 57L78 64L75 57L68 54L75 51L78 44Z" fill="#D82D75" />
            <path d="M162 38L164 43L169 45L164 47L162 52L160 47L155 45L160 43L162 38Z" fill="#2C3145" />
            <path d="M120 32L122.5 38L128.5 40.5L122.5 43L120 49L117.5 43L111.5 40.5L117.5 38L120 32Z" fill="#D82D75" />
          </svg>
        );
      case 'cleaning':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="48" fill="#F6F7FA" />
            <path
              d="M100 42C90 42 84 51 84 61C84 74 93 90 99 102C102 107 107 107 110 100C113 91 116 84 120 84C124 84 127 91 130 100C133 107 138 107 141 102C147 90 156 74 156 61C156 51 150 42 140 42C132 42 126 46 120 49C114 46 108 42 100 42Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
            />
            <path d="M68 78C80 72 90 72 102 78" stroke="#D82D75" strokeWidth="2" strokeLinecap="round" />
            <path d="M144 46C155 40 166 40 175 46" stroke="#D82D75" strokeWidth="2" strokeLinecap="round" />
            <circle cx="164" cy="84" r="5" fill="#D82D75" fillOpacity="0.25" />
            <circle cx="76" cy="52" r="4" fill="#2C3145" fillOpacity="0.18" />
          </svg>
        );
      case 'crowns':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <rect x="64" y="32" width="112" height="76" rx="16" fill="#FDF4F8" />
            <path
              d="M84 56H156V86C156 91 152 95 147 95H136V76H104V95H93C88 95 84 91 84 86V56Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M84 56L92 42H148L156 56" stroke="#D82D75" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M106 56V76M134 56V76" stroke="#2C3145" strokeOpacity="0.35" strokeWidth="1.8" />
          </svg>
        );
      case 'cosmetic':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="48" fill="#FDF4F8" />
            <path
              d="M74 68C86 48 154 48 166 68C154 92 86 92 74 68Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M88 67H152M102 58V78M120 55V81M138 58V78" stroke="#2C3145" strokeOpacity="0.45" strokeWidth="1.8" />
            <circle cx="164" cy="40" r="6" fill="#D82D75" fillOpacity="0.2" stroke="#D82D75" strokeWidth="1.6" />
          </svg>
        );
      case 'extraction':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="48" fill="#F6F7FA" />
            <path
              d="M102 44C93 44 88 52 88 61C88 73 95 86 101 98C104 104 109 104 112 96C114 88 117 82 120 82C123 82 126 88 128 96C131 104 136 104 139 98C145 86 152 73 152 61C152 52 147 44 138 44C131 44 125 48 120 51C115 48 109 44 102 44Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
            />
            <path d="M120 22V35M114 28L120 22L126 28" stroke="#D82D75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M84 108H156" stroke="#2C3145" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
          </svg>
        );
      case 'pediatric':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <circle cx="120" cy="70" r="48" fill="#FDF4F8" />
            <path
              d="M103 44C94 44 88 52 88 62C88 73 94 86 99 97C102 103 107 103 110 96C112 89 116 83 120 83C124 83 128 89 130 96C133 103 138 103 141 97C146 86 152 73 152 62C152 52 146 44 137 44C130 44 125 48 120 51C115 48 110 44 103 44Z"
              fill="#FFFFFF"
              stroke="#2C3145"
              strokeWidth="2.2"
            />
            <circle cx="111" cy="64" r="2.2" fill="#2C3145" />
            <circle cx="129" cy="64" r="2.2" fill="#2C3145" />
            <path d="M113 71C116 75 124 75 127 71" stroke="#D82D75" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        );
      case 'orthodontics':
        return (
          <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" aria-hidden="true">
            <rect x="58" y="42" width="124" height="56" rx="14" fill="#F6F7FA" />
            <rect x="74" y="54" width="20" height="32" rx="6" fill="#FFFFFF" stroke="#2C3145" strokeWidth="2" />
            <rect x="98" y="52" width="20" height="36" rx="6" fill="#FFFFFF" stroke="#2C3145" strokeWidth="2" />
            <rect x="122" y="52" width="20" height="36" rx="6" fill="#FFFFFF" stroke="#2C3145" strokeWidth="2" />
            <rect x="146" y="54" width="20" height="32" rx="6" fill="#FFFFFF" stroke="#2C3145" strokeWidth="2" />
            <path d="M68 70H172" stroke="#D82D75" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="81" y="66" width="6" height="8" rx="1.5" fill="#D82D75" />
            <rect x="105" y="66" width="6" height="8" rx="1.5" fill="#D82D75" />
            <rect x="129" y="66" width="6" height="8" rx="1.5" fill="#D82D75" />
            <rect x="153" y="66" width="6" height="8" rx="1.5" fill="#D82D75" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`w-full ${className} bg-gradient-to-br from-[#FEFDFB] via-[#F9FAFC] to-[#FDF4F8] border-b border-[#E5E7EB]/80 flex items-center justify-center p-4 overflow-hidden`}
    >
      {renderArtwork()}
    </div>
  );
}

export function ResilientClinicImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
}) {
  const [failed, setFailed] = React.useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F7FA] to-[#FDF4F8] text-[#2C3145] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <DentalPostLogo compact />
        <p className="mt-3 text-xs text-[#646B7E] max-w-[24ch]">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F6F7FA] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
