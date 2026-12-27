export function PerchedBird() {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-full w-full overflow-visible">
      <g className="bird-body-group">
        <path d="M22 33 L21 39 M26 33 L27 39" stroke="#B89A5A" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M16 28 L6 33 L9 27 Z" fill="#A987A9" />
        <ellipse cx="23" cy="26" rx="8.5" ry="6.5" fill="#F5F0E9" />
        <path d="M24 23 C28 24, 30 28, 26 31 C23 31, 21 28, 24 23 Z" fill="#D99BAF" />
        <g className="bird-wing-group">
          <path d="M16 24 C20 21, 26 23, 25 28 C21 30, 17 28, 16 24 Z" fill="#D8C7AC" stroke="#292321" strokeWidth="0.6" />
        </g>
        <g className="bird-head-group">
          <circle cx="29" cy="18" r="4.6" fill="#F5F0E9" />
          <circle cx="30.5" cy="17.2" r="0.9" fill="#292321" />
          <path d="M33.2 17.5 L37.5 19 L33 20.2 Z" fill="#B89A5A" />
        </g>
      </g>
    </svg>
  );
}

export function FlyingBird() {
  return (
    <div className="bird-flying pointer-events-none fixed left-10 top-10 z-50" aria-hidden="true">
      <svg className="h-14 w-14" viewBox="0 0 48 48" fill="none">
        <path d="M16 28 L5 33 L10 26 Z" fill="#A987A9" />
        <ellipse cx="23" cy="26" rx="8.5" ry="6" fill="#F5F0E9" />
        <path d="M14 23 C18 11, 30 13, 27 24 Z" fill="#D8C7AC" />
        <circle cx="30" cy="18" r="4.5" fill="#F5F0E9" />
        <circle cx="31.5" cy="17.2" r="0.9" fill="#292321" />
        <path d="M34 17.5 L38.5 19 L34 20.2 Z" fill="#B89A5A" />
      </svg>
    </div>
  );
}
