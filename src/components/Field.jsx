// Label above a form control, with an optional hint below.
export default function Field({ label, hint, className = '', children }) {
  return (
    <label className={`field ${className}`.trim()}>
      <span className="label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}
