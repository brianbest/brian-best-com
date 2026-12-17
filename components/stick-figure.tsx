// A hand-drawn stick figure, waving. Plain SVG attributes only (no CSS classes)
// so the same drawing also works inside the Open Graph image.
export function StickFigure({ width = 84 }: { width?: number }) {
  const height = Math.round((width * 170) / 100)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 170"
      width={width}
      height={height}
      fill="none"
      stroke="#111"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="A stick figure waving hello"
    >
      {/* head */}
      <ellipse cx="48" cy="28" rx="16.5" ry="17.5" transform="rotate(-8 48 28)" fill="#fff" />
      {/* body */}
      <path d="M48 46 C47 68 50 88 49 108" />
      {/* arm at rest */}
      <path d="M48 62 C41 74 35 86 30 98" />
      {/* arm waving */}
      <path d="M48 62 C58 60 67 51 74 38" />
      {/* wave marks */}
      <path d="M81 31 L87 26" strokeWidth="2" />
      <path d="M83 40 L90 39" strokeWidth="2" />
      {/* legs */}
      <path d="M49 108 C44 124 38 141 34 159" />
      <path d="M49 108 C55 124 61 141 66 159" />
    </svg>
  )
}
