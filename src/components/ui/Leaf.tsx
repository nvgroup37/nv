/** Decorative botanical leaf used at section edges, as in the design. */
export function Leaf({ className = "", tone = "#7fa36a" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 120 70" className={className} aria-hidden focusable="false">
      <path d="M6 64C30 16 72 2 116 6 96 44 60 66 6 64Z" fill={tone} opacity=".85" />
      <path d="M8 63C42 44 74 26 112 8" stroke="#fff" strokeOpacity=".55" strokeWidth="1.6" fill="none" />
      <path d="M40 46l-6-16M58 36l-4-18M76 26l-1-14M50 41l14 4M68 31l16 2" stroke="#fff" strokeOpacity=".35" strokeWidth="1.1" fill="none" />
    </svg>
  );
}
