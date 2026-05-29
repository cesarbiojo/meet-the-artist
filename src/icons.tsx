// SVG stroke icons — 1.25px stroke, currentColor, no fill

const Ico = ({ d, w = 16, h = 16, fine = false }: {
  d: string | string[]; w?: number; h?: number; fine?: boolean;
}) => (
  <svg
    width={w} height={h} viewBox="0 0 24 24"
    fill="none" stroke="currentColor"
    strokeWidth={fine ? 1 : 1.25}
    strokeLinecap="round" strokeLinejoin="round"
  >
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

export const Icons = {
  back:    <Ico d="M15 5 L8 12 L15 19" w={18} h={18} />,
  menu:    <Ico d={["M4 7 H20","M4 12 H20","M4 17 H20"]} />,
  user:    <Ico d={["M12 12 a4 4 0 1 0 0 -8 a4 4 0 1 0 0 8","M4 21 a8 8 0 0 1 16 0"]} />,
  msg:     <Ico d="M5 5 H19 V16 H12 L7 20 V16 H5 Z" />,
  share:   <Ico d={["M5 12 V20 H19 V12","M12 4 V15","M7 9 L12 4 L17 9"]} w={18} h={18} />,
  heart:   <Ico d="M12 20 S4 14 4 9 a4 4 0 0 1 8 -1 a4 4 0 0 1 8 1 c0 5 -8 11 -8 11 Z" />,
  star:    <Ico d="M12 4 L14.2 9.5 L20 10 L15.6 13.8 L17 19.5 L12 16.4 L7 19.5 L8.4 13.8 L4 10 L9.8 9.5 Z" />,
  play:    <Ico d="M9 6 L18 12 L9 18 Z" />,
  plus:    <Ico d={["M12 5 V19","M5 12 H19"]} />,
  arrowRt: <Ico d={["M5 12 H19","M13 6 L19 12 L13 18"]} />,
  arrowUp: <Ico d={["M5 19 L19 5","M9 5 H19 V15"]} />,
  shield:  <Ico d="M12 3 L19 6 V12 C19 16 16 19 12 21 C8 19 5 16 5 12 V6 Z" />,
  send:    <Ico d="M4 12 L20 4 L13 20 L11 13 L4 12 Z" />,
  edit:    <Ico d={["M4 20 L4 16 L16 4 L20 8 L8 20 Z","M13 7 L17 11"]} />,
  cog:     <Ico d={["M12 9 a3 3 0 1 0 0 6 a3 3 0 1 0 0 -6","M19.4 14 a7.5 7.5 0 0 0 0 -4 l1.6 -1.2 l-1.6 -2.8 l-1.9 0.6 a7.5 7.5 0 0 0 -3.5 -2 L13.6 2.6 H10.4 L9.9 4.6 a7.5 7.5 0 0 0 -3.5 2 L4.6 6 L3 8.8 L4.6 10 a7.5 7.5 0 0 0 0 4 L3 15.2 L4.6 18 l1.8 -0.6 a7.5 7.5 0 0 0 3.5 2 l0.5 2 h3.2 l0.5 -2 a7.5 7.5 0 0 0 3.5 -2 l1.9 0.6 l1.6 -2.8 Z"]} />,
  check:   <Ico d="M5 12 L10 17 L19 7" />,
  more:    <Ico d={["M5 12 a1 1 0 1 0 0 -2 a1 1 0 1 0 0 2","M12 12 a1 1 0 1 0 0 -2 a1 1 0 1 0 0 2","M19 12 a1 1 0 1 0 0 -2 a1 1 0 1 0 0 2"]} />,
  // Small refined versions for art action rows (14px, fine stroke)
  shareSm:    <Ico w={14} h={14} fine d={["M12 4 V14","M8.5 7.5 L12 4 L15.5 7.5","M6 13 V19 H18 V13"]} />,
  starSm:     <Ico w={14} h={14} fine d="M12 4 L13.95 8.6 L19 9.05 L15.2 12.4 L16.4 17.3 L12 14.6 L7.6 17.3 L8.8 12.4 L5 9.05 L10.05 8.6 Z" />,
  bookmarkSm: <Ico w={14} h={14} fine d="M7 4 H17 V20 L12 16.5 L7 20 Z" />,
  bagSm:      <Ico w={14} h={14} fine d={["M6.5 8 H17.5 L16.6 20 H7.4 Z","M9.5 8 V6.5 A2.5 2.5 0 0 1 14.5 6.5 V8"]} />,
};

// Tiny art-action row
export function ArtActions({ withCart = true, dim = false }: { withCart?: boolean; dim?: boolean }) {
  const c = dim ? '#9C9A96' : '#2B2A27';
  return (
    <div style={{ display: 'flex', gap: 14, color: c, marginTop: 8 }}>
      {Icons.shareSm}
      {Icons.starSm}
      {Icons.bookmarkSm}
      {withCart && Icons.bagSm}
    </div>
  );
}
