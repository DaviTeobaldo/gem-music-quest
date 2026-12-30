// Movimento de solfejo em 4 para destros: 1 embaixo, 2 para dentro, 3 para fora, 4 em cima.
const POINTS = [
  { n: 1, x: 100, y: 165 },
  { n: 2, x: 35, y: 105 },
  { n: 3, x: 165, y: 105 },
  { n: 4, x: 100, y: 30 },
];

export function ConductingDiagram() {
  return (
    <figure className="text-center">
      <svg viewBox="0 0 200 200" className="mx-auto w-52 border-2 border-white" role="img" aria-label="Movimento em 4: embaixo, esquerda, direita e em cima">
        <polyline points={[...POINTS, POINTS[0]].map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="5 5" />
        {POINTS.map((p) => (
          <g key={p.n}>
            <rect x={p.x - 13} y={p.y - 13} width="26" height="26" fill={p.n === 1 ? '#eab308' : '#15132b'} stroke="#fff" strokeWidth="2" />
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fill={p.n === 1 ? '#0b0a1a' : '#fff'}>{p.n}</text>
          </g>
        ))}
      </svg>
      <figcaption className="text-xs">Mão direita, vista por quem conduz.</figcaption>
    </figure>
  );
}
