import type { HTMLAttributes } from 'react';

type Props = HTMLAttributes<HTMLElement> & { gold?: boolean };

export function PixelCard({ gold, className = '', ...props }: Props) {
  return <section className={`${gold ? 'pixel-card-gold' : 'pixel-card'} ${className}`} {...props} />;
}
