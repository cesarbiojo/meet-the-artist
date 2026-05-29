interface AnnotationProps {
  x: number;
  y: number;
  text: string;
  width?: number;
}

export function Annotation({ x, y, text, width }: AnnotationProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={10}
      fill="#999"
      fontStyle="italic"
      fontFamily="monospace"
      textAnchor={width ? 'middle' : 'start'}
    >
      {text}
    </text>
  );
}
