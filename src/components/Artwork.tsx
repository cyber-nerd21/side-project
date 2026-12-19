export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="mark" fill="currentColor">
      <path d="M4 26l10-6v18L4 44z" />
      <path d="M19 17l10-6v27l-10 6z" />
      <path d="M34 8l10-6v36l-10 6z" />
    </svg>
  );
}

// Ellipses share a centre but trace different surfaces as the active topic changes.
export function Wireframe() {
  return (
    <svg className="wireframe" viewBox="-160 -160 320 320" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="wire" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7883ff" />
          <stop offset=".52" stopColor="#acdeff" />
          <stop offset="1" stopColor="#c794ff" />
        </linearGradient>
      </defs>
      <g strokeWidth=".68" stroke="url(#wire)">
        {Array.from({ length: 42 }, (_, index) => (
          <ellipse key={index} rx="105" ry="48" style={{ "--index": index } as React.CSSProperties} />
        ))}
      </g>
    </svg>
  );
}