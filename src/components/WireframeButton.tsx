interface WireframeButtonProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  primary?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
}

export function WireframeButton({
  x, y, width, height, label, primary, onClick, disabled,
}: WireframeButtonProps) {
  return (
    <g
      onClick={disabled ? undefined : onClick}
      style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
    >
      <rect
        x={x} y={y} width={width} height={height}
        fill={primary ? '#0066FF' : 'white'}
        stroke={primary ? '#0044CC' : '#333'}
        strokeWidth={primary ? 2 : 1.5}
        rx={4}
        opacity={disabled ? 0.4 : 1}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 + 4}
        textAnchor="middle"
        fontSize={Math.min(12, height * 0.4)}
        fill={primary ? 'white' : '#333'}
        fontFamily="monospace"
        fontWeight={primary ? 'bold' : 'normal'}
        style={{ pointerEvents: 'none' }}
      >
        {label}
      </text>
    </g>
  );
}
