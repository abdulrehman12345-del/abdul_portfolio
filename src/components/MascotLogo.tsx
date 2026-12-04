import { useState } from 'react';
import { ASSETS, PERSONAL_INFO } from '../data/personal';

interface MascotLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  decorative?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<MascotLogoProps['size']>, string> = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
  xl: 'h-24 w-24',
};

export function MascotLogo({
  size = 'md',
  className = '',
  decorative = false,
}: MascotLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full border border-[#484E54] bg-[#1C2024] shadow-md ${SIZE_CLASSES[size]} ${className}`}
    >
      {!hasError ? (
        <img
          src={ASSETS.mascotLogo}
          alt={decorative ? '' : `${PERSONAL_INFO.name} 3D illustrated mascot`}
          aria-hidden={decorative ? true : undefined}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden={decorative ? true : undefined}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#292E33] to-[#15191D] text-xs font-semibold text-[#E8EAEC]"
        >
          Dev
        </div>
      )}
    </div>
  );
}
