// Every color here keeps a white initial readable (4.5:1 or better).
const COLORS = ['#0f7b72', '#8a3fa8', '#c2306b', '#965800', '#2f6fa3', '#4a6178'];

// The same username always gets the same color, on every device.
function colorFor(name) {
  let hash = 0;
  for (const ch of name.toLowerCase()) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

export default function Avatar({ name, size = 42, open = false, className = '' }) {
  const label = name || '?';
  return (
    <span
      aria-hidden="true"
      className={`avatar ${open ? 'avatar-open' : ''} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.41), background: colorFor(label) }}
    >
      {label[0].toUpperCase()}
    </span>
  );
}
