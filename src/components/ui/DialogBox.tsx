import { useEffect, type ReactNode } from 'react';
import { useKey } from '../../hooks/useKey';
import { useReaderStore } from '../../store/useReaderStore';
import { Sprite } from '../pixel/Sprite';
import { PixelCard } from './PixelCard';

interface Props {
  text: string;
  onNext?: () => void;
  children?: ReactNode; // partitura e botão de áudio
}

export function DialogBox({ text, onNext, children }: Props) {
  const setText = useReaderStore((s) => s.setText);
  useEffect(() => {
    setText(text);
    return () => setText('');
  }, [text, setText]);
  useKey([' '], () => onNext?.(), Boolean(onNext));

  return (
    <PixelCard className="flex flex-col gap-4 sm:flex-row">
      <div className="flex flex-col items-center gap-2">
        <Sprite name="master" />
        <span className="font-pixel text-[8px] text-arcane">MESTRE</span>
      </div>
      <div className="min-w-0 flex-1 space-y-3">
        <p className="max-w-prose whitespace-pre-line">{text}</p>
        {children}
        {onNext && <p className="text-right text-xs text-cyan">ESPAÇO para avançar</p>}
      </div>
    </PixelCard>
  );
}
