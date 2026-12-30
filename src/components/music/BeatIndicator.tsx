export function BeatIndicator({ beat }: { beat: number | null }) {
  return (
    <div className="flex justify-center gap-4" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className={`grid h-12 w-12 place-content-center border-2 font-pixel text-xs ${
            i === 0 ? 'border-gold-light' : 'border-white'
          } ${beat === i ? (i === 0 ? 'bg-gold text-night' : 'bg-mint text-night') : 'bg-panel'}`}
        >
          {i + 1}
        </span>
      ))}
    </div>
  );
}
