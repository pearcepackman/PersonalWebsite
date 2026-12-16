export default function Voyager() {
  return (
    <div className="voyager" aria-hidden="true">
      <span className="tumble"><svg viewBox="0 0 120 120">
        <defs>
          <radialGradient id="voyager-dish" cx=".36" cy=".3" r=".8">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset=".45" stopColor="#e3e5ef" />
            <stop offset=".8" stopColor="#9aa0ba" />
            <stop offset="1" stopColor="#646a88" />
          </radialGradient>
          <linearGradient id="voyager-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f3d78f" />
            <stop offset=".5" stopColor="#c99a45" />
            <stop offset="1" stopColor="#6d4f20" />
          </linearGradient>
          <linearGradient id="voyager-metal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9bed3" />
            <stop offset="1" stopColor="#464c69" />
          </linearGradient>
        </defs>

        {/* Magnetometer boom */}
        <path d="M66 66 116 104" stroke="#b4b9ce" strokeWidth="1.6" />
        <path d="M70 63 116 104" stroke="#7a809c" strokeWidth=".9" />
        <path d="M74 72l3-4M83 79l3-4M92 86l3-4M101 93l3-4" stroke="#b4b9ce" strokeWidth=".8" />

        {/* Generators */}
        <path d="M50 66 22 94" stroke="#a5abc2" strokeWidth="2.2" />
        <g transform="rotate(-45 18 98)" fill="url(#voyager-metal)">
          <rect x="4" y="93.5" width="8" height="9" rx="2" />
          <rect x="13.5" y="93.5" width="8" height="9" rx="2" />
          <rect x="23" y="93.5" width="8" height="9" rx="2" />
        </g>

        {/* Camera arm */}
        <path d="M72 60 98 52" stroke="#a5abc2" strokeWidth="2.4" />
        <rect x="94" y="45" width="13" height="10" rx="2" fill="url(#voyager-metal)" />
        <circle cx="104" cy="50" r="2.8" fill="#0b0d22" stroke="#d5d8e6" strokeWidth=".9" />
        <rect x="83" y="51" width="6" height="8" rx="1" fill="#c99a45" />

        {/* Body and golden record */}
        <path d="M41 56h38l-3.5 14.5q-15.5 5-31 0z" fill="url(#voyager-gold)" />
        <path d="M49 57l1.5 15M60 57v16M71 57l-1.5 15" stroke="#5a4019" strokeWidth=".8" opacity=".7" />
        <circle cx="55" cy="65" r="4" fill="#ffe7a6" stroke="#8a6525" strokeWidth=".7" />
        <circle cx="55" cy="65" r="1.2" fill="#8a6525" />

        {/* Dish */}
        <ellipse cx="60" cy="41" rx="39" ry="20.5" fill="#4f5573" />
        <ellipse cx="60" cy="39" rx="39" ry="20" fill="url(#voyager-dish)" />
        <ellipse cx="60" cy="39" rx="38.4" ry="19.4" fill="none" stroke="#fff" strokeWidth="1" opacity=".8" />
        <ellipse cx="60" cy="41" rx="25" ry="12" fill="none" stroke="#7b81a0" strokeWidth=".6" opacity=".6" />
        <ellipse cx="60" cy="42.5" rx="10" ry="4.6" fill="#8b91ad" opacity=".55" />
        <path d="M38 34 60 12 83 35M60 12 59 50" stroke="#eef0f8" strokeWidth="1.3" fill="none" />
        <ellipse cx="60" cy="12.5" rx="6" ry="2.8" fill="#f6f7fc" stroke="#7b81a0" strokeWidth=".6" />
        <path d="M57.5 14h5v5h-5z" fill="#9aa0ba" />
      </svg></span>
    </div>
  );
}
