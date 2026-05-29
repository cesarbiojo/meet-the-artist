interface WireframeBoxProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label?: string;
  interactive?: boolean;
  onClick?: () => void;
  fill?: string;
  dashed?: boolean;
}

export function WireframeBox({
  x, y, width, height, label, interactive, onClick, fill = 'none', dashed = false,
}: WireframeBoxProps) {
  return (
    <g onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      <rect
        x={x} y={y} width={width} height={height}
        fill={fill}
        stroke={interactive ? '#0066FF' : '#333'}
        strokeWidth={interactive ? 2.5 : 1.5}
        strokeDasharray={dashed ? '6 3' : undefined}
        rx={2}
      />
      {label && (
        <text
          x={x + width / 2}
          y={y + height / 2 + 4}
          textAnchor="middle"
          fontSize={10}
          fill="#888"
          fontStyle="italic"
          fontFamily="monospace"
          style={{ pointerEvents: 'none' }}
        >
          {label}
        </text>
      )}
    </g>
  );
}
