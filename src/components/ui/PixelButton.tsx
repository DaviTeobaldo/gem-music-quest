import type { ButtonHTMLAttributes } from 'react';
import { audio } from '../../services/audioEngine';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { gold?: boolean };

export function PixelButton({ gold, className = '', onClick, ...props }: Props) {
  return (
    <button
      type="button"
      className={`pixel-btn ${gold ? 'pixel-btn-gold' : ''} ${className}`}
      onClick={(e) => {
        audio.sfx('select');
        onClick?.(e);
      }}
      {...props}
    />
  );
}
