// Bordered panel with an optional heading row. `aside` sits at the right of the heading.
export default function Card({ title, aside, className = '', children }) {
  return (
    <section className={`card ${className}`.trim()}>
      {(title || aside) && (
        <header className="card-head">
          {title && <h2 className="card-title">{title}</h2>}
          {aside}
        </header>
      )}
      {children}
    </section>
  );
}
