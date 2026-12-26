import type { Note } from "../projects/notes";

// The artwork shares the orbit's CSS colors and sits directly in its star field.
export default function NoteFigure({ note }: { note: Note }) {
  const id = "diagram-" + note.key;
  const face = "url(#" + id + "-face)";
  const edge = "url(#" + id + "-edge)";
  const shine = "url(#" + id + "-light)";
  return (
    <svg
      className="note-figure"
      viewBox="-220 -220 440 440"
      role="img"
      aria-label={note.alt}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient id={id + "-face"} x1="0" y1="0" x2=".94" y2="1">
          <stop stopColor="currentColor" stopOpacity=".8" />
          <stop offset=".29" stopColor="var(--primary)" stopOpacity=".96" />
          <stop offset="1" stopColor="#080f28" />
        </linearGradient>
        <linearGradient id={id + "-edge"}>
          <stop stopColor="#070f27" />
          <stop offset=".15" stopColor="var(--primary)" />
          <stop offset=".36" stopColor="#0c1737" />
          <stop offset=".83" stopColor="#060c23" />
          <stop offset="1" stopColor="var(--primary)" />
        </linearGradient>
        <radialGradient id={id + "-light"}>
          <stop stopColor="white" />
          <stop offset=".1" stopColor="currentColor" />
          <stop offset=".33" stopColor="currentColor" stopOpacity=".37" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g opacity=".44" strokeWidth=".95">
        <circle r="169" opacity=".45" />
        <circle r="174" strokeDasharray="1 12.015" strokeWidth="6" />
        <circle r="201" strokeDasharray="2 5" opacity=".48" />
        <ellipse rx="226" ry="69" transform="rotate(-31)" />
      </g>
      {note.key === "brief" && (
        <g transform="translate(0 -52)">
          {[104, 52, 0].map((y) => (
            <g key={y} transform={"translate(0 " + y + ")"}>
              <path d="M-135 -6 1 64 135 -6v10L1 74 -135 4Z" fill={edge} />
              <path d="M-135 -6 0 -76 135 -6 1 64Z" fill={face} stroke="#d5ecff" />
              <g transform="matrix(.97 .50 -.97 .50 0 -66)" strokeWidth="2.5">
                <path d="M4 5H116M6 35H48M6 45H48M6 55H48M6 65H48M6 75H38M5 93H116M5 104H96M5 115H109" />
                <rect x="5" y="13" width="84" height="10" fill="currentColor" stroke="none" />
                <rect x="60" y="35" width="54" height="43" fill="var(--primary)" />
                <path d="M62 74 81 55 91 65 100 55 114 69" />
                <circle cx="95" cy="46" r="4" fill="currentColor" />
              </g>
            </g>
          ))}
          <path d="M-135 -6V96M1 64v104M135 -6V99" strokeDasharray="2 5" opacity=".78" />
          <circle cx="-135" cy="-6" r="23" fill={shine} stroke="none" />
        </g>
      )}
      {note.key === "db" && (
        <g>
          {[46, -19, -84].map((y) => (
            <g key={y} transform={"translate(0 " + y + ")"}>
              <path d="M-105 0v46a105 36 0 0 0 210 0V0" fill={edge} />
              <ellipse rx="105" ry="36" fill={face} stroke="#dceaff" />
              {[28, 52, 76].map((r) => (
                <ellipse key={r} rx={r} ry={r / 3} opacity=".58" />
              ))}
              <path d="M-105 36a105 36 0 0 0 210 0" opacity=".5" />
              <path d="M-87 25v17m8-13v17m8-13v17m8-15v17m8-14v17" strokeWidth="2.4" />
              <circle cx="70" cy="42" r="18" fill={shine} stroke="none" />
              <circle cx="70" cy="42" r="3" fill="white" />
              <circle cx="56" cy="46" r="2.5" fill="currentColor" />
            </g>
          ))}
        </g>
      )}
      {note.key === "ai" && (
        <g>
          {[
            [0, -118],
            [105, -59],
            [105, 59],
            [0, 118],
            [-105, 59],
            [-105, -59],
          ].map(([x, y]) => (
            <g key={x + "," + y}>
              <path d={"M0 0L" + x + " " + y} />
              <circle cx={x * 0.65} cy={y * 0.65} r="3" fill="white" />
              <g transform={"translate(" + x + " " + y + ")"}>
                <path d="M-22-28H8L22-14V28H-22Z" fill={face} />
                <path d="M8-28V-14H22M-13-7H12M-13 1H12M-13 9H12M-13 17H3" strokeWidth="1.8" />
              </g>
            </g>
          ))}
          <circle r="49" fill={face} stroke="#dceeff" />
          {[0, 45, 90, 135].map((deg) => (
            <ellipse key={deg} rx="39" ry="16" transform={"rotate(" + deg + ")"} />
          ))}
          <circle r="35" fill={shine} stroke="none" />
          <circle r="5" fill="white" />
        </g>
      )}
      <g opacity=".58" transform="rotate(-31)">
        <path d="M226 0A226 69 0 0 1-226 0" strokeWidth="1" />
        <circle cx="-226" r="3.4" fill="#fff" />
      </g>
      {[
        [127, -112],
        [-106, 132],
        [164, 41],
      ].map(([x, y]) => (
        <g key={x} transform={"translate(" + x + " " + y + ")"}>
          <circle r="19" stroke="none" fill={shine} />
          <circle r="3.3" fill="white" />
          <circle r="8.2" opacity=".45" />
        </g>
      ))}
    </svg>
  );
}
