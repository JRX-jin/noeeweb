import React from 'react';
import logoUrl from '../../assets/资源 2@4x.png';

export const Logo: React.FC<{ className?: string }> = ({ className = 'h-16 w-auto' }) => {
  return (
    <span
      className={`inline-flex shrink-0 items-center overflow-hidden rounded-none leading-none ${className}`}
    >
      <img
        src={logoUrl}
        alt="NoEE"
        className="h-full w-auto rounded-none object-contain object-left"
        decoding="async"
      />
    </span>
  );
};
