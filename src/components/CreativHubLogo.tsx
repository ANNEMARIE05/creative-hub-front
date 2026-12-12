import React, { useId } from 'react';

interface CreativHubLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'responsive';
  showSubtext?: boolean;
  className?: string;
}

export const CreativHubLogo: React.FC<CreativHubLogoProps> = ({
  size = 'md',
  showSubtext = true,
  className = '',
}) => {
  const uid = useId();
  const blueGradId = `chBlueGrad-${uid}`;
  const orangeGradId = `chOrangeGrad-${uid}`;

  const iconDimensions =
    size === 'sm'
      ? 'w-9 h-8'
      : size === 'lg'
        ? 'w-14 h-12'
        : size === 'responsive'
          ? 'w-8 h-7 sm:w-11 sm:h-9'
          : 'w-11 h-9';
  const titleSize =
    size === 'sm'
      ? 'text-[17px]'
      : size === 'lg'
        ? 'text-[26px]'
        : size === 'responsive'
          ? 'text-[16px] sm:text-[20px]'
          : 'text-[20px]';
  const africaSize =
    size === 'sm'
      ? 'text-[7px]'
      : size === 'lg'
        ? 'text-[10px]'
        : size === 'responsive'
          ? 'text-[6.5px] sm:text-[8px]'
          : 'text-[8px]';

  return (
    <div className={`inline-flex items-center gap-2 sm:gap-2.5 select-none shrink-0 ${className}`}>
      {/* Exact vector recreation of the CreativHub CH + connected network emblem */}
      <svg
        viewBox="0 0 118 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={blueGradId} x1="8" y1="10" x2="62" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D82FF" />
            <stop offset="55%" stopColor="#0E4BFF" />
            <stop offset="100%" stopColor="#0824C8" />
          </linearGradient>
          <linearGradient id={orangeGradId} x1="34" y1="12" x2="78" y2="84" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9618" />
            <stop offset="55%" stopColor="#FF7700" />
            <stop offset="100%" stopColor="#F25C00" />
          </linearGradient>
        </defs>

        {/* Blue glossy C arc */}
        <path
          d="M62 12H38C20.5 12 8 27.2 8 48C8 68.8 20.5 84 38 84H62L52.5 68.5H39C29.5 68.5 23.5 60 23.5 48C23.5 36 29.5 27.5 39 27.5H52.5L62 12Z"
          fill={`url(#${blueGradId})`}
        />
        {/* Subtle top highlight on C */}
        <path
          d="M58 14.5H38.5C24.5 14.5 14 25.5 11.5 41C16 29.5 25.5 23 39 23H53L58 14.5Z"
          fill="#68B5FF"
          fillOpacity="0.45"
        />

        {/* Orange H */}
        <path
          d="M36 33H49.5V43.5H63.5V19.5L73.5 12H78V84H73.5L63.5 76.5V56.5H49.5V65H36V33Z"
          fill={`url(#${orangeGradId})`}
        />

        {/* Right orbital network arc */}
        <path
          d="M80 20C95.5 22.5 107 34.2 107 48C107 62.5 95 74.5 80 77.5"
          stroke="#DCEBFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M89 24.5L91 44.5L103 39M91 44.5L99 54M89.5 61L103.5 63.5M89.5 61L88 74.5"
          stroke="#FF8D28"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M91 44.5L104 63.5"
          stroke="#4F92FF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />

        {/* Network nodes */}
        <circle cx="89" cy="24" r="6" fill="#FF840A" />
        <circle cx="104" cy="39" r="5" fill="#FF8D1A" />
        <circle cx="91" cy="45" r="5.5" fill="#FF7700" />
        <circle cx="89.5" cy="60.5" r="3.6" fill="#F25C00" />
        <circle cx="104" cy="63" r="5.2" fill="#1D63FF" />
        <circle cx="88.5" cy="75" r="5.4" fill="#1146EE" />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold tracking-tight whitespace-nowrap ${titleSize}`}>
          <span className="text-white">Creativ</span>
          <span className="text-[#FF7A00]">Hub</span>
        </span>
        {showSubtext && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="h-[1px] flex-1 bg-[#FF7A00]/80 rounded-full min-w-[10px]" />
            <span
              className={`font-display font-bold tracking-[0.28em] text-[#4C8BFF] whitespace-nowrap ${africaSize}`}
            >
              AFRICA
            </span>
            <span className="h-[1px] flex-1 bg-[#FF7A00]/80 rounded-full min-w-[10px]" />
          </div>
        )}
      </div>
    </div>
  );
};
