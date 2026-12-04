import Icon from './Icon';

// Amber row for a missing or inconsistent piece of evidence, or a product limit.
export default function Warn({ title, icon = 'alert', children, className = '' }) {
  return (
    <div className={`warn ${className}`.trim()}>
      <Icon name={icon} size={18} />
      <div>
        {title && <strong>{title}</strong>}
        {children && <span>{children}</span>}
      </div>
    </div>
  );
}
