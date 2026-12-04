import Icon from './Icon';

// Selectable option. Teal border, tint and text when selected.
export default function Chip({ selected, onClick, icon, children, className = '' }) {
  return (
    <button
      type="button"
      className={`chip${selected ? ' is-selected' : ''} ${className}`.trim()}
      aria-pressed={selected}
      onClick={onClick}
    >
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </button>
  );
}
