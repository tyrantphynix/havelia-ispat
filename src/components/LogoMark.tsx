import React from 'react';

export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/images/havelia-logo-client.jpg"
      alt="Havelia Ispat logo"
      width={640}
      height={640}
      className={`${className} shrink-0 rounded-full object-cover`}
    />
  );
}
