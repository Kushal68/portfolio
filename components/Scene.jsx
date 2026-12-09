const stop = (v, o) => ({ stopColor: `var(${v})`, stopOpacity: o });

export default function Scene() {
  return (
    <svg
      className="scene"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="gl">
          <stop offset="0" style={stop("--glow", 0.75)} />
          <stop offset="1" style={stop("--glow", 0)} />
        </radialGradient>
        <linearGradient id="f1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop("--m1")} />
          <stop offset="1" style={stop("--sky3")} />
        </linearGradient>
        <linearGradient id="f2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={stop("--m2")} />
          <stop offset=".75" style={stop("--m1")} />
          <stop offset="1" style={stop("--m3")} />
        </linearGradient>
      </defs>
      <g className="sun l" data-s="-0.10">
        <g className="sunpos">
          <circle cx="1010" cy="200" r="190" fill="url(#gl)" />
          <circle cx="1010" cy="200" r="48" style={{ fill: "var(--accent)" }} />
        </g>
      </g>
      <path
        className="l"
        data-s="0.04"
        fill="url(#f1)"
        d="M0 350 L110 300 L210 330 L340 250 L450 300 L580 215 L700 290 L860 240 L990 315 L1150 255 L1290 315 L1440 280 V520 H0Z"
      />
      <g className="l" data-s="0.08">
        <path
          fill="url(#f2)"
          d="M0 440 L170 385 L320 415 L510 335 L630 205 L682 120 L706 150 L732 96 L760 140 L800 215 L915 335 L1090 395 L1260 365 L1440 415 V520 H0Z"
        />
        <path
          style={{ fill: "var(--snow)" }}
          opacity=".92"
          d="M662 172 L682 120 L706 150 L732 96 L760 140 L780 182 L752 166 L732 192 L708 170 L686 190Z"
        />
      </g>
      <path
        className="l"
        data-s="0"
        fill="var(--m3)"
        d="M0 478 Q300 438 560 472 T1100 458 T1440 476 V520 H0Z"
      />
    </svg>
  );
}
