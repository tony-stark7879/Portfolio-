import type { HTMLAttributes, MouseEvent } from 'react';

/** Updates the spotlight position used by the `.card::before` gradient. */
export function trackSpotlight(event: MouseEvent<HTMLElement>) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  target.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  featured?: boolean;
}

export function Card({ featured, className = '', children, ...rest }: CardProps) {
  return (
    <div
      onMouseMove={trackSpotlight}
      className={`card ${featured ? 'ring-gradient' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
