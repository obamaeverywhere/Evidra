// The single fictional case that runs through every screen.
// Every number, name and reference here is invented. Components read from
// this file (via CaseContext); no case values are typed into components.

export const demoCase = {
  ref: 'EV-DEMO-001',
  role: 'agent',                 // agent | merchant | customer
  provider: 'DemoPay',           // fictional provider
  providerNote: 'fictional provider',
  incidentType: 'phone_scam',    // phone_scam | wrong_transfer | account_access | disputed_cashout
  amountBDT: 8500,
  incidentDate: '2026-11-14',
  incidentTime: '15:42',
  txnRef: 'DEMO7F3K92Q',
  receiverMasked: '01XXX-XXXXXX',
  description:
    'A caller said he was from provider support and asked me to complete a transfer to verify my outlet account.',

  evidence: [
    { id: 'E1', kind: 'sms', label: 'SMS screenshot',
      body: 'You have sent BDT 8,500.00 to 01XXX-XXXXXX. TrxID DEMO7F3K92Q. 14/11/2026 15:42',
      note: 'Fictional message' },
    { id: 'E2', kind: 'receipt', label: 'Receipt',
      body: 'Cash-in receipt · Amount: BDT 8,500 · 14 Nov 2026 · 3:42 PM',
      note: 'No reference number printed', warn: true },
    { id: 'E3', kind: 'note', label: 'Transaction details',
      body: 'Typed in by the user: call came at about 3:38 PM',
      note: 'User-entered' }
  ],

  extracted: [
    { field: 'Amount',          value: 'BDT 8,500.00',          confirmed: false, sensitive: false },
    { field: 'Date & time',     value: '14 Nov 2026 · 3:42 PM',  confirmed: false, sensitive: false },
    { field: 'Transaction ID',  value: 'DEMO7F3K92Q',           confirmed: false, sensitive: false },
    { field: 'Receiver number', value: '01XXX-XXXXXX',          confirmed: false, sensitive: true  }
  ],

  timeline: [
    { time: 'about 3:38 PM', text: 'Call from an unknown number', flag: 'Call time not confirmed' },
    { time: '3:42 PM',       text: 'BDT 8,500 sent',             flag: 'Note says 8,000' },
    { time: '3:55 PM',       text: 'Caller could not be reached', flag: null },
    { time: '4:20 PM',       text: 'Receipt and SMS saved',      flag: 'Receipt has no reference' }
  ],

  checklist: [
    { item: 'SMS screenshot',          have: true  },
    { item: 'Receipt',                 have: true  },
    { item: 'Call log screenshot',     have: false },
    { item: 'Distributor contact note', have: false }
  ],

  escalation: [
    { channel: 'Distributor', submitted: '2026-11-15', reference: 'DEMO-D-1042',  response: 'Logged' },
    { channel: 'Provider',    submitted: '2026-11-18', reference: 'DEMO-P-88317', response: 'Day 4 of 10' },
    { channel: 'CIPC',        submitted: null,         reference: null,           response: 'If still unresolved' }
  ],

  draft: {
    en: `Subject: Complaint about a transaction made after a deceptive phone call

I am an MFS agent. On 14 Nov 2026 at about 3:38 PM, I received a call from an unknown number. At 3:42 PM, BDT 8,500 was sent from my agent wallet.

Attached evidence: SMS screenshot (E1), receipt (E2), transaction details (E3).`,
    bn: `বিষয়: প্রতারণামূলক ফোনকলের পর লেনদেন সংক্রান্ত অভিযোগ

আমি একজন এমএফএস এজেন্ট। ১৪ নভেম্বর ২০২৬ তারিখে বিকাল আনুমানিক ৩:৩৮ মিনিটে একটি অপরিচিত নম্বর থেকে ফোন আসে। এরপর বিকাল ৩:৪২ মিনিটে ৮,৫০০ টাকা পাঠানো হয়।

সংযুক্ত প্রমাণ: এসএমএস স্ক্রিনশট (E1), রসিদ (E2), লেনদেনের বিবরণ (E3)।`
  }
};

// Display labels for the coded values above.
export const ROLES = {
  agent: 'Agent',
  merchant: 'Merchant',
  customer: 'Customer'
};

export const INCIDENT_TYPES = {
  phone_scam: 'Phone scam',
  wrong_transfer: 'Wrong transfer',
  account_access: 'Account access',
  disputed_cashout: 'Disputed cash-out'
};

// ---------- Supporting seed data (also fictional) ----------

// The demo starts with E1 and E2 in the vault; the upload area adds the next seeded item.
export const INITIAL_EVIDENCE_COUNT = 2;

export const providers = [{ name: 'DemoPay', note: 'fictional provider' }];

// Where the demo case stands. "today" is the fictional current date of the demo.
export const disputeWindow = {
  totalDays: 10,
  currentDay: 4,
  deadline: '2026-12-02',
  today: '2026-11-24'
};

export const caseStatus = {
  bucket: 'open',            // open | draft | resolved
  stage: 'With provider',
  nextAction: 'Wait for provider response'
};

// Two extra dashboard rows, for texture only.
export const otherCases = [
  { ref: 'EV-DEMO-002', incidentType: 'wrong_transfer', amountBDT: 2300, provider: 'DemoPay',
    bucket: 'draft', stage: 'Draft', nextAction: 'Add evidence', updated: '2026-11-21' },
  { ref: 'EV-DEMO-003', incidentType: 'disputed_cashout', amountBDT: 12000, provider: 'DemoPay',
    bucket: 'resolved', stage: 'Resolved', nextAction: 'None', updated: '2026-11-03' }
];

// Consistency checks flag the evidence, never a person.
export const consistencyChecks = [
  { title: 'Call time is missing',
    detail: 'The call time is typed from memory (about 3:38 PM). A call log screenshot would confirm it.' },
  { title: 'Amounts do not match',
    detail: 'The SMS and receipt show BDT 8,500. A typed note says 8,000.' },
  { title: 'Receipt has no transaction reference',
    detail: 'The receipt (E2) prints no reference. The SMS (E1) shows DEMO7F3K92Q.' }
];

// A research figure never appears without its source and scope.
export const research = {
  figure: '60.9%',
  text: 'of affected agents in the survey filed no complaint.',
  source: 'TIB survey of 664 agents, Nov 2023 – May 2025.',
  scope: 'A survey finding, not a national rate.'
};
