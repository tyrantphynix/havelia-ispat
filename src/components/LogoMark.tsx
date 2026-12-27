import React from 'react';

export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/images/havelia-logo-client.png"
      alt="Havelia Ispat logo"
      className={`${className} shrink-0 rounded-full object-contain`}
    />
  );
}
