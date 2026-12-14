import React, {useState} from 'react';

export function BloomLogoMark({className = 'w-6 h-6'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M15.5 27.5C15.5 20.5 11.2 14.4 4.5 12.2C4.2 18.8 8.3 25.1 15.5 27.5Z"
        fill="#2C9630"
      />
      <path
        d="M16.2 27.5C16.2 18.2 21.1 10.6 28 7.5C28.4 16.4 23.6 24.4 16.2 27.5Z"
        fill="#44BC47"
      />
      <path
        d="M15.8 27.5C14.1 19.6 15.6 11.5 19.2 4.8C13.6 7.8 10.4 14.3 12.1 21.4C12.7 23.7 14.1 25.8 15.8 27.5Z"
        fill="#7AD85B"
        fillOpacity="0.88"
      />
    </svg>
  );
}

export function CtaLeafDecor({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M196 24C118 28 52 84 36 168C32 188 34 202 36 208C42 210 58 212 80 206C158 186 202 112 196 24Z"
        fill="currentColor"
      />
      <path
        d="M42 204C78 164 128 106 184 38"
        stroke="white"
        strokeOpacity="0.16"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M84 156L134 148M112 124L158 112M138 92L174 80"
        stroke="white"
        strokeOpacity="0.12"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FooterTurbineWatermark({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 240 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main turbine */}
      <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 220L155 88H161L166 220" />
        <circle cx="158" cy="84" r="5" />
        {/* Blade 1 (up-right) */}
        <path d="M161 80L215 16C217 14 220 16 218 19L163 85" />
        {/* Blade 2 (left) */}
        <path d="M153 84L74 80C71 80 71 76 74 75L154 79" />
        {/* Blade 3 (down-right) */}
        <path d="M160 89L198 164C199 167 195 169 193 166L155 88" />
      </g>
      {/* Secondary smaller background turbine */}
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" opacity="0.65">
        <path d="M74 220L77 140H81L84 220" />
        <circle cx="79" cy="138" r="3.5" />
        <path d="M81 135L114 96C115 95 117 96 116 98L82 138" />
        <path d="M75 138L28 136C26 136 26 133 28 133L76 135" />
        <path d="M80 141L103 186C104 188 101 189 100 187L77 141" />
      </g>
    </svg>
  );
}

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E9F5E9] via-[#DCEFD8] to-[#C6E5C2] text-[#267028] ${className}`}
        role="img"
        aria-label={alt}
      >
        <BloomLogoMark className="w-10 h-10 mb-2 opacity-80" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-tight opacity-85 px-4 text-center">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
