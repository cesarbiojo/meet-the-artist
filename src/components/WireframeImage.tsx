interface WireframeImageProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
}

export function WireframeImage({ x, y, width, height, label }: WireframeImageProps) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="#e0e0e0" stroke="#aaa" strokeWidth={1.5} rx={2} />
      <line x1={x} y1={y} x2={x + width} y2={y + height} stroke="#bbb" strokeWidth={1} />
      <line x1={x + width} y1={y} x2={x} y2={y + height} stroke="#bbb" strokeWidth={1} />
      {label && (
        <text
          x={x + width / 2}
          y={y + height / 2 + 4}
          textAnchor="middle"
          fontSize={10}
          fill="#888"
          fontFamily="monospace"
          fontStyle="italic"
        >
          {label}
        </text>
      )}
    </g>
  );
}
