const INK = "#1B1B2F";

/** Original illustration: a smiling lavender retro computer, a trailing plant, a stack of books and three sparks. */
export function WelcomeIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 290 260"
      className={className}
      role="img"
      aria-label="A smiling retro computer on a desk beside a potted plant and a stack of books"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* desk */}
      <path d="M8 238h274" stroke={INK} strokeWidth="4" />

      {/* sparks */}
      <g stroke="#5236B8" strokeWidth="4">
        <path d="M44 40l-14-12" />
        <path d="M38 62H20" />
        <path d="M58 24l-4-17" />
      </g>

      {/* books */}
      <g stroke={INK} strokeWidth="3.5">
        <rect x="14" y="212" width="74" height="24" rx="4" fill="#5236B8" />
        <path d="M22 220h44" stroke="#ECE6F8" strokeWidth="3" />
        <rect x="20" y="190" width="66" height="22" rx="4" fill="#FFCE4A" />
        <path d="M28 198h34" stroke="#FFF4B8" strokeWidth="3" />
        <rect x="16" y="169" width="70" height="21" rx="4" fill="#F8D9D2" />
        <path d="M74 169v21" />
      </g>

      {/* computer */}
      <g stroke={INK} strokeWidth="4">
        <path d="M120 186h56l8 22h-72Z" fill="#B9A8F0" />
        <rect x="76" y="42" width="146" height="146" rx="20" fill="#B9A8F0" />
        <rect x="92" y="58" width="114" height="92" rx="12" fill="#ECE6F8" />
        <rect x="94" y="208" width="112" height="22" rx="6" fill="#FFFFFF" />
        <path
          d="M106 219h4M118 219h4M130 219h4M142 219h4M154 219h4M166 219h4M178 219h4M190 219h4"
          strokeWidth="3"
        />
        <circle cx="196" cy="170" r="6" fill="#9FE08A" strokeWidth="3" />
        <path d="M104 170h40" strokeWidth="3" />
      </g>
      {/* face */}
      <g>
        <circle cx="130" cy="96" r="6" fill={INK} />
        <circle cx="168" cy="96" r="6" fill={INK} />
        <circle cx="132" cy="94" r="1.8" fill="#FFFFFF" />
        <circle cx="170" cy="94" r="1.8" fill="#FFFFFF" />
        <path d="M134 116c9 10 23 10 32 0" stroke={INK} strokeWidth="4" fill="none" />
        <ellipse cx="118" cy="112" rx="7" ry="4" fill="#F8D9D2" />
        <ellipse cx="180" cy="112" rx="7" ry="4" fill="#F8D9D2" />
      </g>

      {/* plant */}
      <g stroke={INK} strokeWidth="3.5">
        <path d="M232 190h44l-6 46h-32Z" fill="#5236B8" />
        <path d="M228 182h52v10h-52Z" fill="#B9A8F0" />
        <path
          d="M254 182c-2-26-14-40-24-52M254 182c4-24 14-36 26-44M246 186c-16 4-24 18-26 40"
          fill="none"
          stroke="#2F6E1A"
          strokeWidth="3.5"
        />
        <ellipse cx="230" cy="128" rx="11" ry="7" fill="#6DB33F" transform="rotate(-35 230 128)" />
        <ellipse cx="240" cy="150" rx="10" ry="6" fill="#8CC84B" transform="rotate(25 240 150)" />
        <ellipse cx="280" cy="138" rx="11" ry="7" fill="#6DB33F" transform="rotate(30 280 138)" />
        <ellipse cx="268" cy="160" rx="10" ry="6" fill="#8CC84B" transform="rotate(-20 268 160)" />
        <ellipse cx="222" cy="206" rx="10" ry="6" fill="#6DB33F" transform="rotate(70 222 206)" />
        <ellipse cx="219" cy="228" rx="9" ry="5.5" fill="#8CC84B" transform="rotate(100 219 228)" />
      </g>
    </svg>
  );
}
