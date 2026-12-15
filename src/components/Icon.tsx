const paths = {
  wifi: "M2 8a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 16a4.5 4.5 0 0 1 6 0M12 20h.01",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  check: "m4 12 5 5L20 6",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2",
  bulb: "M9 18h6M10 22h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7Z",
  door: "M2 21h20M5 21V3h14v18M14 12h1",
  socket: "M4 2h16q2 0 2 2v16q0 2-2 2H4q-2 0-2-2V4q0-2 2-2Zm5 7v3m6-3v3m-4 4h2",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  diagonal: "M5 19 19 5M6 5h13v13",
  code: "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  layers: "m12 2 10 5-10 5L2 7Z M2 12l10 5 10-5M2 17l10 5 10-5",
  network: "M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4m-7 4v-4h14v4",
  cube: "m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 20V12m-9-5 9 5 9-5m-4.5 2.5-9-5",
  bag: "M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3",
  menu: "M2 6h20M2 12h20M2 18h20",
  close: "m5 5 14 14M5 19 19 5",
  plus: "M5 12h14m-7-7v14",
  pause: "M8 5v14M16 5v14",
  play: "m7 4 12 8-12 8Z",
  reset: "M3 4v6h6m-6 0a9 9 0 1 1 .6 6",
  chevron: "m6 9 6 6 6-6",
  home: "M3 10 12 3l9 7v11h-7v-7h-4v7H3Z",
  school: "m1 9 11-5 11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6m3-1v7",
  farm: "M12 22V11C12 5 16 3 22 3c0 7-3 10-10 10Zm0 5C5 18 2 15 2 9c6 0 10 3 10 9Z",
  city: "M2 21h20M4 21V8h6v13m0-18h9v18M7 12v1m0 3v1m6-10h3m-3 4h3m-3 4h3",
  truck: "M2 17V5h13v12H8m7-9h4l3 5v4h-2m-12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm12 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  care: "M3 10 12 3l9 7v11H3ZM12 11v6m-3-3h6",
  cross: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z",
  factory: "M3 21V3h4v9l7-5v5l7-5v14H3Zm5-5v1m4-1v1m4-1v1",
  shield: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z",
};
export type SymbolName = keyof typeof paths;

export default function Icon({ name, size = 20, className }: { name: SymbolName; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
