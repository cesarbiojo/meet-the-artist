interface WireframeTextProps {
  x: number;
  y: number;
  text: string;
  size?: number;
  bold?: boolean;
  anchor?: 'start' | 'middle' | 'end';
  italic?: boolean;
  fill?: string;
}

export function WireframeText({
  x, y, text, size = 13, bold, anchor = 'start', italic, fill = '#333',
}: WireframeTextProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={bold ? 'bold' : 'normal'}
      textAnchor={anchor}
      fontStyle={italic ? 'italic' : 'normal'}
      fill={fill}
      fontFamily="monospace"
    >
      {text}
    </text>
  );
}
