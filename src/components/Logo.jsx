export default function Logo() {
  return (
    <svg className="h-auto w-40 md:w-48" viewBox="0 0 196 48" role="img" aria-label="Soprano's Burger">
      <rect x="1" y="1" width="194" height="46" rx="3" fill="#0C0909" stroke="#D4A353" strokeWidth="1.5" />
      <rect x="5" y="5" width="4" height="38" fill="#9E1B24" />
      <g fontFamily="Oswald, sans-serif" fontWeight="700">
        <text x="18" y="16" fill="#D4A353" fontSize="10" letterSpacing="3">THE</text>
        <text x="18" y="37" fill="#F5EDE6" fontSize="23" letterSpacing="0.5">SOPRANO&apos;S</text>
        <rect x="138" y="11" width="48" height="26" rx="2" fill="#9E1B24" />
        <text x="162" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="12" letterSpacing="1.2">BURGER</text>
      </g>
    </svg>
  );
}
