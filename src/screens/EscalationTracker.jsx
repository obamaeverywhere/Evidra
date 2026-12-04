import { useState } from 'react';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Chip from '../components/Chip';
import Field from '../components/Field';
import Icon from '../components/Icon';
import Warn from '../components/Warn';
import { useCase } from '../state/CaseContext';
import { ROLES, disputeWindow } from '../data/demoCase';
import { DISPUTE_RULE, NEVER_DOES, ROLE_ICONS, routeForRole } from '../data/routing';
import { formatDate } from '../data/format';

export default function EscalationTracker() {
  const { state, dispatch } = useCase();
  const route = routeForRole(state.role);
  const channels = route.map((s) => s.channel);

  // Only show log rows for channels that are on this role's route.
  const log = state.escalation.filter((r) => channels.includes(r.channel));
  const submitted = log.filter((r) => r.submitted);
  const notYet = log.filter((r) => !r.submitted && !submitted.some((s) => s.channel === r.channel));

  const [formOpen, setFormOpen] = useState(false);
  const blank = { channel: channels[0], submitted: disputeWindow.today, reference: '', response: '' };
  const [form, setForm] = useState(blank);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const formChannel = channels.includes(form.channel) ? form.channel : channels[0];

  function onAdd(e) {
    e.preventDefault();
    dispatch({
      type: 'ADD_ESCALATION_ROW',
      row: {
        channel: formChannel,
        submitted: form.submitted,
        reference: form.reference.trim() || null,
        response: form.response.trim(),
        userAdded: true
      }
    });
    setForm(blank);
    setFormOpen(false);
  }

  const lastFor = (channel) => submitted.filter((r) => r.channel === channel).pop();

  return (
    <section className="screen">
      <header className="screen-head">
        <div>
          <h1 className="screen-title">Escalation tracker</h1>
          <p className="screen-lede">The official route for this case, and a record of what you have submitted.</p>
        </div>
      </header>

      <Card
        title="Official route"
        aside={<Badge>Planned rules engine · demo uses a lookup table</Badge>}
      >
        <div className="role-switch">
          <span className="label">Case role</span>
          <div className="chip-row">
            {Object.entries(ROLES).map(([id, label]) => (
              <Chip
                key={id}
                icon={ROLE_ICONS[id]}
                selected={state.role === id}
                onClick={() => dispatch({ type: 'SET_ROLE', role: id })}
              >
                {label}
              </Chip>
            ))}
          </div>
          <span className="quiet small">Change the role and the route below is rebuilt.</span>
        </div>

        <ol className="route" key={state.role} aria-label={`Escalation route for ${ROLES[state.role]}`}>
          <li className="route-node is-start">
            <Icon name={ROLE_ICONS[state.role]} size={24} />
            <span className="route-order">You</span>
            <strong>{ROLES[state.role]}</strong>
            <span className="quiet small">Prepares the complaint</span>
          </li>
          {route.map((step) => {
            const last = lastFor(step.channel);
            return (
              <li key={step.id} className="route-step">
                <Icon name="chevron-right" size={24} className="route-arrow" />
                <div className={`route-node is-${step.kind}`}>
                  <Icon name={step.icon} size={24} />
                  <span className="route-order">{step.order ? `${step.order} step` : step.tag}</span>
                  <strong>{step.name}</strong>
                  <span className="quiet small">{step.detail}</span>
                  {step.kind === 'required' && (
                    <span className={`route-status${last ? ' is-done' : ''}`}>
                      {last ? `Submitted ${formatDate(last.submitted)}` : 'Not submitted yet'}
                    </span>
                  )}
                  {step.kind === 'further' && (
                    <span className="route-status">After the provider's final response</span>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="tracker">
        <div className="tracker-main">
          <div className="card window">
            <div className="window-head">
              <Badge><Icon name="clock" size={14} /> {disputeWindow.totalDays} working days: provider dispute period</Badge>
              <span className="strong">
                Day {disputeWindow.currentDay} of {disputeWindow.totalDays} · provider has until {formatDate(disputeWindow.deadline)}
              </span>
            </div>
            <div
              className="segments"
              role="img"
              aria-label={`Day ${disputeWindow.currentDay} of ${disputeWindow.totalDays}`}
            >
              {Array.from({ length: disputeWindow.totalDays }, (_, i) => (
                <span
                  key={i}
                  className={i + 1 < disputeWindow.currentDay ? 'is-past' : i + 1 === disputeWindow.currentDay ? 'is-today' : ''}
                >
                  {i + 1}
                </span>
              ))}
            </div>
            <p className="quiet small">{DISPUTE_RULE} The day count here is simulated for the demo.</p>
          </div>

          <Card
            title="Submission log"
            aside={
              !formOpen && (
                <button type="button" className="btn btn-outline btn-sm" onClick={() => setFormOpen(true)}>
                  <Icon name="document" size={16} /> Add update
                </button>
              )
            }
          >
            {formOpen && (
              <form className="log-form" onSubmit={onAdd}>
                <Field label="Channel">
                  <select className="input" value={formChannel} onChange={set('channel')}>
                    {route.map((s) => (
                      <option key={s.id} value={s.channel}>{s.name}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Date submitted">
                  <input className="input" type="date" required value={form.submitted} onChange={set('submitted')} />
                </Field>
                <Field label="Reference you were given">
                  <input className="input" type="text" value={form.reference} onChange={set('reference')} placeholder="e.g. DEMO-P-00000" />
                </Field>
                <Field label="Response">
                  <input className="input" type="text" required value={form.response} onChange={set('response')} placeholder="e.g. Acknowledged by phone" autoFocus />
                </Field>
                <div className="log-form-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setFormOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Add to log</button>
                </div>
              </form>
            )}

            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th>Submitted</th>
                    <th>Reference</th>
                    <th>Response</th>
                  </tr>
                </thead>
                <tbody>
                  {submitted.map((r, i) => (
                    <tr key={`${r.channel}-${i}`}>
                      <td className="strong">{r.channel}</td>
                      <td>{formatDate(r.submitted)}</td>
                      <td>{r.reference || '—'}</td>
                      <td>
                        {r.response}
                        {r.userAdded && <span className="new-tag">Added just now</span>}
                      </td>
                    </tr>
                  ))}
                  {notYet.map((r) => (
                    <tr key={r.channel} className="row-pending">
                      <td>{r.channel}</td>
                      <td>—</td>
                      <td>—</td>
                      <td>{r.response}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="card-foot">Entered by the user. No link to provider systems.</p>
          </Card>
        </div>

        <Card title="What Evidra never does" className="never">
          <div className="stack-2">
            {NEVER_DOES.map((text) => (
              <Warn key={text} icon="x" title={text} />
            ))}
          </div>
          <p className="quiet small">
            You submit through the official channel yourself, then record the date, reference and response here.
          </p>
        </Card>
      </div>
    </section>
  );
}
