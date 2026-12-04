import { Link } from 'react-router-dom';
import Card from '../components/Card';
import Icon from '../components/Icon';
import { useCase } from '../state/CaseContext';
import { INCIDENT_TYPES, caseStatus, disputeWindow, otherCases, research } from '../data/demoCase';
import { formatBDT, formatDate } from '../data/format';

export default function Dashboard() {
  const { state } = useCase();

  const lastUpdated = state.escalation
    .map((r) => r.submitted)
    .filter(Boolean)
    .sort()
    .pop();

  const rows = [
    {
      ref: state.ref,
      incidentType: state.incidentType,
      amountBDT: state.amountBDT,
      provider: state.provider,
      ...caseStatus,
      updated: lastUpdated,
      active: true
    },
    ...otherCases
  ];

  const count = (bucket) => rows.filter((r) => r.bucket === bucket).length;
  const stats = [
    { label: 'Open cases', value: count('open') },
    { label: 'Drafts', value: count('draft') },
    { label: 'Resolved', value: count('resolved') }
  ];

  return (
    <section className="screen">
      <header className="screen-head">
        <div>
          <h1 className="screen-title">Dashboard</h1>
          <p className="screen-lede">Your cases, and the one thing to do next.</p>
        </div>
        <Link to="/new" className="btn btn-primary btn-lg push-right">
          <Icon name="document" />
          Start a case
        </Link>
      </header>

      <div className="dash-top">
        {stats.map((s) => (
          <div className="card stat" key={s.label}>
            <span className="label">{s.label}</span>
            <span className="stat-value">{s.value}</span>
          </div>
        ))}

        <div className="card next-action">
          <span className="label">
            <Icon name="clock" size={16} /> Next action · {state.ref}
          </span>
          <p className="next-action-text">
            Day {disputeWindow.currentDay} of {disputeWindow.totalDays} — provider has until{' '}
            {formatDate(disputeWindow.deadline)} to respond.
          </p>
          <Link to="/escalation" className="btn btn-outline">
            Open escalation tracker
            <Icon name="chevron-right" size={18} />
          </Link>
        </div>
      </div>

      <Card title="Cases">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Type</th>
                <th className="num">Amount</th>
                <th>Provider</th>
                <th>Stage</th>
                <th>Next action</th>
                <th>Last updated</th>
                <th aria-label="Open" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.ref} className={r.active ? 'row-active' : ''}>
                  <td className="strong nowrap">{r.ref}</td>
                  <td>{INCIDENT_TYPES[r.incidentType]}</td>
                  <td className="num strong">{formatBDT(r.amountBDT)}</td>
                  <td>{r.provider}</td>
                  <td><span className={`stage stage-${r.bucket}`}>{r.stage}</span></td>
                  <td>{r.nextAction}</td>
                  <td className="nowrap">{formatDate(r.updated)}</td>
                  <td className="cell-action">
                    {r.active ? (
                      <Link to="/summary" className="link">
                        Open <Icon name="chevron-right" size={16} />
                      </Link>
                    ) : (
                      <span className="quiet">Sample row</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="card-foot">
          {state.provider} is a {state.providerNote}. Sample rows are for illustration and have no detail view.
        </p>
      </Card>

      <div className="card research">
        <span className="research-figure">{research.figure}</span>
        <p>
          {research.text} <span className="quiet">{research.source} {research.scope}</span>
        </p>
      </div>
    </section>
  );
}
