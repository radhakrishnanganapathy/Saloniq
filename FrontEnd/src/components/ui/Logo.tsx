import React from 'react';
import { Scissors } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  subtitle?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, subtitle }) => {
  const iconBox =
    size === 'sm'
      ? 'h-8 w-8 rounded-lg'
      : size === 'lg'
        ? 'h-11 w-11 rounded-xl'
        : 'h-9 w-9 rounded-lg';

  const iconSize = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const titleSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg';

  return (
    <div className="flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-brand text-white flex items-center justify-center shadow-sm shrink-0`}
      >
        <Scissors className={iconSize} strokeWidth={2.2} />
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`${titleSize} font-bold tracking-tight text-content-primary`}>
            Saloniq
          </span>
          {subtitle && (
            <span className="text-xs text-content-secondary">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  );
};
