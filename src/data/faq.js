// Shown in the "About this demo" drawer. Wording stays inside what the
// research supports; do not add figures, partners or timelines here.

export const faq = [
  {
    q: 'Is this real data?',
    a: 'No. Every case, number, reference and provider name is fictional, including DemoPay. No real transaction, phone number or person appears anywhere.'
  },
  {
    q: 'Does Evidra detect fraud?',
    a: 'No. It is used after an incident, by the affected person. Detection is a provider-side job needing private transaction data, and competing there would be a different product.'
  },
  {
    q: 'Can Evidra recover my money?',
    a: "No, and it never claims it will. Bangladesh Bank's Payment Systems Report 2025 records BDT 813.26 million of reported MFS fraud value in 2025, of which 91.3% went unrecovered. Evidra reduces the effort of making a complete complaint; it does not change recovery odds and does not promise an outcome."
  },
  {
    q: 'Does it file the complaint for me?',
    a: 'No. The user submits through the official channel themselves and records the date, reference and response. Automatic submission would need a formal provider partnership and permitted integration, neither of which exists.'
  },
  {
    q: 'Are you affiliated with Bangladesh Bank or any MFS provider?',
    a: 'No. Bangladesh Bank and its CIPC are named because they are the real escalation route. There is no partnership, integration or endorsement.'
  },
  {
    q: 'What is actually built?',
    a: 'This front-end prototype, with fictional data. OCR for Bangla and English, the secure backend, the language-model drafting and the rules engine are designed but not built, and are labelled Planned throughout.'
  },
  {
    q: 'Then what is the AI doing here?',
    a: 'In the planned system: reading fields off receipts and SMS screenshots, classifying the incident into a small transparent taxonomy, checking the timeline for gaps, and drafting a complaint from facts the user has confirmed. It makes no judgement about who is at fault and assigns no score to any person.'
  },
  {
    q: 'What data would you store?',
    a: 'Only what the case needs, with consent, redaction and deletion controls. Never a PIN, OTP, password or full NID image. Wallet numbers and NID fields are redacted before export. Users confirm every extracted field, and original files are preserved unmodified.'
  },
  {
    q: 'How is this different from just calling the provider hotline?',
    a: 'It is not a replacement for the hotline — it prepares the person for it. The TIB survey (664 agents, Nov 2023 – May 2025) found 60.9% of affected agents filed no complaint at all; among non-filers, 55.3% saw no benefit and 25.9% found the process too time-consuming. The hypothesis under test is that a guided evidence pack reduces that friction. It is a hypothesis, not a proven result.'
  },
  {
    q: 'Who pays for it?',
    a: 'The intended model is B2B2C: the end user is the agent or merchant, the likely buyer is a distributor, super-agent or agent-network operator. Charging a person who has just lost money is explicitly not the plan. No buyer has yet committed; validating that is the next step.'
  },
  {
    q: 'How do you know agents want this?',
    a: 'We do not yet. The problem evidence is from the TIB survey and Bangladesh Bank reporting; the commercial model is an unvalidated hypothesis. The next step is 10–15 interviews — 5 agents, 3 merchants, 2 distributors, 2 people familiar with provider complaint handling — reconstructing real past incidents rather than asking whether they like the idea.'
  },
  {
    q: 'Which SDG does this serve?',
    a: 'SDG 16, Target 16.3, equal access to justice, with a limited and practical contribution: less information and process friction when using a grievance mechanism that already exists. Secondary alignment with SDG 8, Target 8.10. We do not claim to improve any UN indicator.'
  },
  {
    q: 'How would you measure whether it works?',
    a: 'Four product-level proxies: time to prepare a complete complaint pack, share of cases with every required evidence field filled, share of users submitting to the correct first-line channel, and user-reported understanding of the next step.'
  },
  {
    q: 'What happens after ten working days?',
    a: "Providers are required to resolve disputes within ten working days under MFS Regulations 2022. If the case is still unresolved after the provider's final response, the user may take it to Bangladesh Bank's CIPC with that response and the supporting documents. Evidra shows the route and keeps the record; it does not escalate on anyone's behalf."
  }
];
