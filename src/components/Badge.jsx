// Amber outline pill. Carries "Concept demo · fictional data", "Planned" and similar honesty labels.
export default function Badge({ children, className = '' }) {
  return <span className={`badge ${className}`.trim()}>{children}</span>;
}
