import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Warn from '../components/Warn';
import { useCase } from '../state/CaseContext';

const SAFEGUARDS = [
  { icon: 'database', text: 'Original files preserved' },
  { icon: 'check', text: 'User confirms before anything is used' },
  { icon: 'eye-off', text: 'Redaction before export' }
];

// Renders text with every occurrence of `token` wrapped so it can be blurred.
function Sensitive({ text, token, hidden }) {
  const parts = text.split(token);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <span className={`sensitive${hidden ? ' is-hidden' : ''}`} aria-label={hidden ? 'Hidden number' : undefined}>
          {token}
        </span>
      )}
    </span>
  ));
}

function EvidenceCard({ item, token, hidden }) {
  return (
    <article className="card evidence-card">
      <header className="evidence-head">
        <span className="ev-id">{item.id}</span>
        <h3>{item.label}</h3>
      </header>

      {item.kind === 'sms' && (
        <div className="sms">
          <div className="sms-bubble">
            <Sensitive text={item.body} token={token} hidden={hidden} />
          </div>
        </div>
      )}

      {item.kind === 'receipt' && (
        <ul className="receipt">
          {item.body.split(' · ').map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      )}

      {item.kind === 'note' && <p className="typed-note">{item.body}</p>}

      {item.warn ? <Warn>{item.note}</Warn> : <p className="quiet small">{item.note}</p>}
    </article>
  );
}

export default function EvidenceVault() {
  const { state, dispatch } = useCase();
  const [confirming, setConfirming] = useState(false);

  const shown = state.evidence.slice(0, state.evidenceCount);
  const next = state.evidence[state.evidenceCount];
  const pending = state.extracted.filter((f) => !f.confirmed);
  const hidden = state.maskSensitive;

  const addEvidence = () => dispatch({ type: 'ADD_EVIDENCE' });

  // Confirms the remaining fields one after another, about 250ms apart.
  function confirmAll() {
    setConfirming(true);
    pending.forEach((f, i) => {
      setTimeout(() => {
        dispatch({ type: 'CONFIRM_FIELD', field: f.field });
        if (i === pending.length - 1) setConfirming(false);
      }, i * 250);
    });
  }

  // A dropped file is never read or uploaded; the demo adds its next seeded item instead.
  function onDrop(e) {
    e.preventDefault();
    if (next) addEvidence();
  }

  return (
    <section className="screen">
      <header className="screen-head">
        <div>
          <h1 className="screen-title">Evidence vault</h1>
          <p className="screen-lede">Keep the proof together, then confirm what was read from it.</p>
        </div>
        <div className="mask-toggle push-right">
          {hidden && <Badge>Hidden</Badge>}
          <button
            type="button"
            role="switch"
            aria-checked={hidden}
            className={`switch${hidden ? ' is-on' : ''}`}
            onClick={() => dispatch({ type: 'TOGGLE_MASK' })}
          >
            <span className="switch-track"><span className="switch-thumb" /></span>
            <Icon name="eye-off" size={18} />
            Hide sensitive numbers
          </button>
        </div>
      </header>

      <div className="vault">
        <div className="vault-main">
          <button
            type="button"
            className="dropzone"
            onClick={addEvidence}
            onDragOver={(e) => e.preventDefault()}
            onDrop={onDrop}
            disabled={!next}
          >
            <Icon name={next ? 'upload' : 'check'} size={28} />
            {next ? (
              <>
                <strong>Add receipts, SMS screenshots or details</strong>
                <span>Click to add the next demo item ({next.id} · {next.label}). No file leaves this browser.</span>
              </>
            ) : (
              <>
                <strong>All {state.evidence.length} demo items are in the vault</strong>
                <span>This demo does not accept real files, so there is nothing more to add.</span>
              </>
            )}
          </button>

          <div className="evidence-grid">
            {shown.map((item) => (
              <EvidenceCard key={item.id} item={item} token={state.receiverMasked} hidden={hidden} />
            ))}
          </div>
        </div>

        <Card
          title="Extracted fields"
          aside={<Badge>Planned extraction</Badge>}
          className="extracted"
        >
          <p className="quiet small">
            In this demo the values are seeded, not read by OCR. Nothing is used until you confirm it.
          </p>
          <ul className="field-list">
            {state.extracted.map((f) => (
              <li key={f.field} className={f.confirmed ? 'is-confirmed' : ''}>
                <div>
                  <span className="label">{f.field}</span>
                  <span className="field-value">
                    {f.sensitive ? <Sensitive text={f.value} token={f.value} hidden={hidden} /> : f.value}
                  </span>
                </div>
                {f.confirmed ? (
                  <span className="confirmed-mark">
                    <Icon name="check" size={18} /> Confirmed
                  </span>
                ) : (
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => dispatch({ type: 'CONFIRM_FIELD', field: f.field })}
                    aria-label={`Confirm ${f.field}`}
                  >
                    <Icon name="check" size={16} /> Confirm
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={confirmAll}
            disabled={pending.length === 0 || confirming}
          >
            {pending.length === 0 ? 'All fields confirmed' : confirming ? 'Confirming…' : 'Confirm all fields'}
          </button>
        </Card>
      </div>

      <div className="vault-foot">
        <div className="safeguards">
          {SAFEGUARDS.map((s) => (
            <span className="pill" key={s.text}>
              <Icon name={s.icon} size={16} />
              {s.text}
            </span>
          ))}
          <Badge>Planned secure backend</Badge>
        </div>
        <Link to="/summary" className="btn btn-primary">
          Continue to case summary
          <Icon name="chevron-right" size={18} />
        </Link>
      </div>
    </section>
  );
}
