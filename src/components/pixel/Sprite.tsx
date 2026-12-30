const COLORS: Record<string, string> = {
  k: '#000000', w: '#ffffff', s: '#f2c29b', h: '#5b3a21', b: '#38bdf8',
  p: '#a855f7', g: '#34d399', y: '#eab308', n: '#2b2857',
};

const ART = {
  student: [
    '...hhhhhh...', '..hhhhhhhh..', '..hssssssh..', '..sksssksh..', '..ssssssss..', '...ssskss...',
    '..bbbbbbbb..', '.sbbbyybbbs.', '.sbbbyybbbs.', '...bbbbbb...', '...nn..nn...', '..kkk..kkk..',
  ],
  master: [
    '.....pp.....', '....pppp....', '...ppyypp...', '..pppppppp..', '..sksssksk..', '..wsssssww..',
    '..wwwwwwww..', '.pwwwwwwwwp.', '.ppwwwwwwpp.', '.pppwwwwppp.', '.ppppyypppp.', '.pppppppppp.',
  ],
  slime: [
    '.......kk...', '.......k.k..', '.......k....', '....ggkk....', '..gggggggg..', '.gwgggggggg.',
    '.ggkkggkkgg.', 'gggkkggkkggg', 'gggggggggggg', 'ggggkkkkgggg', 'gggggggggggg', '.gggggggggg.',
  ],
};

export type SpriteName = keyof typeof ART;
const LABELS: Record<SpriteName, string> = { student: 'Estudante', master: 'Mestre', slime: 'Slime Musical' };

export function Sprite({ name, size = 72, animated = false }: { name: SpriteName; size?: number; animated?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12" width={size} height={size} role="img" aria-label={LABELS[name]}
      className={`pixelated shrink-0 ${animated ? 'sprite-bob' : ''}`}
    >
      {ART[name].flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={COLORS[c]} />,
        ),
      )}
    </svg>
  );
}
