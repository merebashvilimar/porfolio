const base = { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24', 'aria-hidden': true };

export const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} strokeWidth="1.8" {...base}><path d="M7 17L17 7M9 7h8v8" /></svg>
);
export const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} strokeWidth="1.8" {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Code = ({ size = 14 }) => (
  <svg width={size} height={size} strokeWidth="1.8" {...base}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>
);
export const Chat = ({ size = 22, sw = 1.6 }) => (
  <svg width={size} height={size} strokeWidth={sw} {...base}><path d="M4 5h16v11H8l-4 4z" /></svg>
);
export const Briefcase = ({ size = 22 }) => (
  <svg width={size} height={size} strokeWidth="1.6" {...base}><path d="M4 7h16v12H4zM9 7V5h6v2" /></svg>
);
export const Calendar = ({ size = 22 }) => (
  <svg width={size} height={size} strokeWidth="1.6" {...base}><path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" /></svg>
);
export const Close = ({ size = 18 }) => (
  <svg width={size} height={size} strokeWidth="1.8" {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
