import { useEffect, useRef } from 'react';
import Badge from './Badge';
import Icon from './Icon';
import { faq } from '../data/faq';

// Slide-over FAQ. Answers the questions a judge would otherwise have to ask in person.
export default function AboutDrawer({ open, onClose }) {
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Keep Tab inside the drawer while it is open.
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll('button, summary, a[href]');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-layer">
      <div className="drawer-scrim" onClick={onClose} />
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-title"
        ref={panelRef}
      >
        <header className="drawer-head">
          <div>
            <h2 id="about-title" className="drawer-title">About this demo</h2>
            <Badge>Concept demo · fictional data</Badge>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} ref={closeRef} aria-label="Close">
            <Icon name="x" />
          </button>
        </header>

        <div className="drawer-body">
          <p className="drawer-lede">
            Evidra is workflow assistance for after an incident: organise what happened, preserve
            proof, prepare a clear complaint, and see which official channel comes next.
          </p>
          <div className="faq">
            {faq.map((item, i) => (
              <details key={item.q} className="faq-item" open={i === 0}>
                <summary>
                  <span>{item.q}</span>
                  <Icon name="chevron-right" size={18} className="faq-chevron" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
