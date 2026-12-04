import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Icon from '../components/Icon';
import Warn from '../components/Warn';
import { useCase } from '../state/CaseContext';
import { consistencyChecks } from '../data/demoCase';
import { ROLE_PROOF } from '../data/routing';
import { buildExportText, downloadText } from '../data/exportText';
import { formatDate } from '../data/format';

const LANGS = [
  { id: 'bn', label: 'বাংলা' },
  { id: 'en', label: 'English' }
];

export default function CaseSummary() {
  const { state, dispatch } = useCase();
  const [exported, setExported] = useState('');

  const lang = state.draftLang;
  const unconfirmed = state.extracted.filter((f) => !f.confirmed).length;
  const proof = state.checklist.filter((c) => ROLE_PROOF[state.role].includes(c.item));

  function onExport() {
    const filename = `${state.ref}-complaint-${lang}.txt`;
    downloadText(filename, buildExportText(state));
    setExported(filename);
  }

  return (
    <section className="screen">
      <header className="screen-head">
        <div>
          <h1 className="screen-title">Case summary</h1>
          <p className="screen-lede">What happened, the complaint you will send, and what is still missing.</p>
        </div>
        <Link to="/escalation" className="btn btn-outline push-right">
          Continue to escalation tracker
          <Icon name="chevron-right" size={18} />
        </Link>
      </header>

      <div className="summary">
        {/* Left: timeline */}
        <Card title="Timeline" aside={<span className="quiet strong">{formatDate(state.incidentDate)}</span>}>
          <ol className="timeline">
            {state.timeline.map((ev) => (
              <li key={ev.time}>
                <span className="tl-time">{ev.time}</span>
                <span className="tl-text">{ev.text}</span>
                {ev.flag && (
                  <span className="tl-flag">
                    <Icon name="alert" size={14} /> {ev.flag}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Card>

        {/* Middle: complaint draft and consistency checks */}
        <div className="summary-mid">
          <Card
            title="Complaint draft"
            aside={
              <div className="seg" role="group" aria-label="Draft language">
                {LANGS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`seg-btn${lang === l.id ? ' is-selected' : ''}`}
                    aria-pressed={lang === l.id}
                    onClick={() => dispatch({ type: 'SET_DRAFT_LANG', lang: l.id })}
                  >
                    <span lang={l.id} className={l.id === 'bn' ? 'bn' : ''}>{l.label}</span>
                  </button>
                ))}
              </div>
            }
          >
            <div className="badge-row">
              <Badge><Icon name="sparkle" size={14} /> AI draft from confirmed facts · review required</Badge>
              <Badge>Planned</Badge>
            </div>
            <p className="quiet small">
              Seeded text in this demo; drafting by a language model is planned. Edit it below before you export.
            </p>

            {unconfirmed > 0 && (
              <Warn title={`${unconfirmed} extracted ${unconfirmed === 1 ? 'field is' : 'fields are'} not confirmed yet.`}>
                {' '}<Link to="/evidence" className="link">Confirm in the evidence vault</Link>
              </Warn>
            )}

            <label className="sr-only" htmlFor="draft">Complaint draft, editable</label>
            <textarea
              id="draft"
              className={`input draft${lang === 'bn' ? ' bn' : ''}`}
              lang={lang}
              rows={11}
              spellCheck={false}
              value={state.draft[lang]}
              onChange={(e) => dispatch({ type: 'EDIT_DRAFT', lang, text: e.target.value })}
            />

            <div className="draft-actions">
              <p className="quiet small" role="status">
                {exported
                  ? `Downloaded ${exported}. Evidra has not filed it; you submit it yourself.`
                  : 'Export saves a .txt file on this device. Nothing is sent anywhere.'}
              </p>
              <button type="button" className="btn btn-primary" onClick={onExport}>
                <Icon name="document" size={18} />
                Export .txt
              </button>
            </div>
          </Card>

          <Card title="Consistency checks" aside={<Badge>Planned rules engine</Badge>}>
            <p className="quiet small">Checks look at the evidence only. They say nothing about any person.</p>
            <div className="stack-2">
              {consistencyChecks.map((c) => (
                <Warn key={c.title} title={c.title}> {c.detail}</Warn>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: proof checklist and evidence index */}
        <div className="summary-side">
          <Card title="Proof checklist">
            <ul className="proof">
              {proof.map((c) => (
                <li key={c.item} className={c.have ? 'have' : 'missing'}>
                  <Icon name={c.have ? 'check' : 'alert'} size={18} />
                  <span className="proof-text">
                    {c.item}
                    {!c.have && <span className="proof-tag">Missing</span>}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Evidence index">
            <ul className="ev-index">
              {state.evidence.map((e, i) => {
                const added = i < state.evidenceCount;
                return (
                  <li key={e.id} className={added ? '' : 'missing'}>
                    <span className="ev-id">{e.id}</span>
                    <span className="proof-text">
                      {e.label}
                      {!added && (
                        <Link to="/evidence" className="proof-tag">Not added yet · open vault</Link>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
