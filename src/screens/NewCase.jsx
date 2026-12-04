import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Chip from '../components/Chip';
import Field from '../components/Field';
import Icon from '../components/Icon';
import { useCase } from '../state/CaseContext';
import { INCIDENT_TYPES, ROLES, providers } from '../data/demoCase';
import { INCIDENT_ICONS, ROLE_ICONS, ROLE_PROOF } from '../data/routing';
import { formatBDT, formatDate, formatTime } from '../data/format';

const STEPS = ['Your role', 'Provider and incident', 'Details'];

export default function NewCase() {
  const { state, dispatch } = useCase();
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const headingRef = useRef(null);
  const firstRender = useRef(true);

  // Move focus to the step heading when the step changes, so keyboard users land in the right place.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const setDetail = (field) => (e) =>
    dispatch({ type: 'SET_DETAIL', field, value: e.target.value });

  function onSubmit(e) {
    e.preventDefault();
    if (step < STEPS.length - 1) setStep(step + 1);
    else navigate('/evidence');
  }

  // The summary fills in as each step is reached.
  const reached = (n) => step >= n;
  const soFar = [
    { label: 'Role', value: ROLES[state.role], show: true },
    { label: 'Provider', value: `${state.provider} (${state.providerNote})`, show: reached(1) },
    { label: 'Incident', value: INCIDENT_TYPES[state.incidentType], show: reached(1) },
    { label: 'Amount', value: formatBDT(state.amountBDT), show: reached(2) },
    { label: 'Date', value: formatDate(state.incidentDate), show: reached(2) },
    { label: 'Time', value: formatTime(state.incidentTime), show: reached(2) },
    { label: 'Transaction ref', value: state.txnRef || '—', show: reached(2) }
  ];

  return (
    <section className="screen">
      <header className="screen-head">
        <div>
          <h1 className="screen-title">New case</h1>
          <p className="screen-lede">Three short steps. Everything is pre-filled for the demo and stays editable.</p>
        </div>
      </header>

      <ol className="steps" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className={`step${i === step ? ' is-current' : ''}${i < step ? ' is-done' : ''}`}>
            <button type="button" onClick={() => setStep(i)} aria-current={i === step ? 'step' : undefined}>
              <span className="step-bar" />
              <span className="step-label">
                <span className="step-num">{i < step ? <Icon name="check" size={14} /> : i + 1}</span>
                {label}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="wizard">
        <form className="card wizard-form" onSubmit={onSubmit}>
          <h2 className="card-title" tabIndex={-1} ref={headingRef}>
            Step {step + 1} of {STEPS.length} · {STEPS[step]}
          </h2>

          {step === 0 && (
            <div className="wizard-body">
              <p className="quiet">Who is making this complaint? The checklist and the escalation route depend on it.</p>
              <div className="chip-row">
                {Object.entries(ROLES).map(([id, label]) => (
                  <Chip
                    key={id}
                    icon={ROLE_ICONS[id]}
                    selected={state.role === id}
                    onClick={() => dispatch({ type: 'SET_ROLE', role: id })}
                    className="chip-lg"
                  >
                    {label}
                  </Chip>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="wizard-body">
              <Field label="Provider" hint="This demo includes one fictional provider only.">
                <select
                  className="input"
                  value={state.provider}
                  onChange={(e) => dispatch({ type: 'SET_PROVIDER', provider: e.target.value })}
                >
                  {providers.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} ({p.note})
                    </option>
                  ))}
                </select>
              </Field>

              <div>
                <span className="label">What happened?</span>
                <div className="chip-grid">
                  {Object.entries(INCIDENT_TYPES).map(([id, label]) => (
                    <Chip
                      key={id}
                      icon={INCIDENT_ICONS[id]}
                      selected={state.incidentType === id}
                      onClick={() => dispatch({ type: 'SET_INCIDENT_TYPE', incidentType: id })}
                      className="chip-lg"
                    >
                      {label}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="wizard-body">
              <div className="field-grid">
                <Field label="Amount (BDT)">
                  <input className="input" type="number" min="0" step="1" inputMode="numeric"
                    value={state.amountBDT} onChange={setDetail('amountBDT')} />
                </Field>
                <Field label="Transaction reference">
                  <input className="input" type="text" value={state.txnRef} onChange={setDetail('txnRef')} />
                </Field>
                <Field label="Date">
                  <input className="input" type="date" value={state.incidentDate} onChange={setDetail('incidentDate')} />
                </Field>
                <Field label="Time">
                  <input className="input" type="time" value={state.incidentTime} onChange={setDetail('incidentTime')} />
                </Field>
              </div>
              <Field label="What happened, in your own words">
                <textarea className="input" rows={4} value={state.description} onChange={setDetail('description')} />
              </Field>
            </div>
          )}

          <div className="wizard-actions">
            {step > 0 && (
              <button type="button" className="btn btn-outline" onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            <button type="submit" className="btn btn-primary push-right">
              {step < STEPS.length - 1 ? 'Continue' : 'Save and add evidence'}
              <Icon name="chevron-right" size={18} />
            </button>
          </div>
        </form>

        <div className="wizard-side">
          <Card title="Case so far" aside={<span className="quiet strong">{state.ref}</span>}>
            <dl className="facts">
              {soFar.map((f) => (
                <div key={f.label} className={f.show ? '' : 'is-empty'}>
                  <dt>{f.label}</dt>
                  <dd>{f.show ? f.value : 'Not chosen yet'}</dd>
                </div>
              ))}
            </dl>
            {reached(2) && state.description && <p className="facts-note">“{state.description}”</p>}
          </Card>

          <Card title="What you will need" aside={<span className="quiet">For: {ROLES[state.role]}</span>}>
            <ul className="need-list">
              {ROLE_PROOF[state.role].map((item) => (
                <li key={item}>
                  <Icon name="document" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
