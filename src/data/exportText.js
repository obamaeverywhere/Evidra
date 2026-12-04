import { INCIDENT_TYPES, ROLES } from './demoCase';
import { ROLE_PROOF } from './routing';
import { formatBDT, formatDate, formatTime } from './format';

// Builds the plain-text complaint pack from the current case state.
export function buildExportText(state) {
  const lang = state.draftLang;
  const evidence = state.evidence.slice(0, state.evidenceCount);
  const proof = state.checklist.filter((c) => ROLE_PROOF[state.role].includes(c.item));
  const log = state.escalation.filter((r) => r.submitted);

  const lines = [
    'EVIDRA — COMPLAINT PACK',
    'Concept demo. All data in this file is fictional.',
    '',
    `Case reference:        ${state.ref}`,
    `Role:                  ${ROLES[state.role]}`,
    `Provider:              ${state.provider} (${state.providerNote})`,
    `Incident type:         ${INCIDENT_TYPES[state.incidentType]}`,
    `Amount:                ${formatBDT(state.amountBDT)}`,
    `Date and time:         ${formatDate(state.incidentDate)}, ${formatTime(state.incidentTime)}`,
    `Transaction reference: ${state.txnRef || '—'}`,
    `Receiver number:       ${state.receiverMasked}`,
    '',
    `COMPLAINT (${lang === 'bn' ? 'Bangla' : 'English'}, reviewed and edited by the user)`,
    '----------------------------------------',
    state.draft[lang].trim(),
    '',
    'EVIDENCE INDEX',
    '----------------------------------------',
    ...evidence.map((e) => `${e.id}  ${e.label} — ${e.note}`),
    '',
    'PROOF CHECKLIST',
    '----------------------------------------',
    ...proof.map((c) => `[${c.have ? 'x' : ' '}] ${c.item}${c.have ? '' : ' (missing)'}`),
    '',
    'SUBMISSIONS RECORDED BY THE USER',
    '----------------------------------------',
    ...(log.length
      ? log.map((r) => `${formatDate(r.submitted)}  ${r.channel}  ${r.reference || '—'}  ${r.response}`)
      : ['None recorded.']),
    '',
    'Prepared by the user with Evidra. Evidra has not filed this complaint.',
    'Submit it yourself through the official channel and record the reference you are given.'
  ];

  return lines.join('\n');
}

// Downloads text as a file using a Blob and an object URL. Nothing leaves the browser.
export function downloadText(filename, text) {
  const blob = new Blob(['﻿', text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
