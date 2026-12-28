import React from 'react';

export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/images/havelia-logo-transparent.png"
      alt="Havelia Ispat logo"
      width={512}
      height={512}
      className={`${className} shrink-0 object-contain`}
    />
  );
}
