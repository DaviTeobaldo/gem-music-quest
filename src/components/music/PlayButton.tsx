import { useEffect, useRef } from 'react';
import { audio } from '../../services/audioEngine';
import type { AudioExample } from '../../types/music';
import { PixelButton } from '../ui/PixelButton';

export function PlayButton({ example, label = 'OUVIR' }: { example: AudioExample; label?: string }) {
  const stop = useRef<() => void>();
  useEffect(() => () => stop.current?.(), []);
  return (
    <PixelButton
      onClick={() => {
        stop.current?.();
        stop.current = audio.play(example);
      }}
    >
      ♪ {label}
    </PixelButton>
  );
}
