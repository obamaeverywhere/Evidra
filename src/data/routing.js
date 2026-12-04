// Role -> escalation steps. The tracker draws its route from this table,
// so changing the case role changes the route. In the planned system a
// rules engine would produce this; here it is a plain lookup.

const DISTRIBUTOR = {
  id: 'distributor', channel: 'Distributor', name: 'Distributor',
  detail: 'Super-agent', icon: 'network', kind: 'required'
};

const PROVIDER = {
  id: 'provider', channel: 'Provider', name: 'Provider',
  detail: 'Complaint cell', icon: 'shield', kind: 'required'
};

const CIPC = {
  id: 'cipc', channel: 'CIPC', name: 'Bangladesh Bank CIPC',
  detail: 'Hotline 16236', icon: 'bank', kind: 'further',
  tag: 'Further official channel'
};

const ROUTES = {
  agent: [DISTRIBUTOR, PROVIDER, CIPC],
  merchant: [PROVIDER, CIPC],
  customer: [PROVIDER, CIPC]
};

const ORDINALS = ['1st', '2nd', '3rd'];

// Required steps are numbered in order; the further channel is not numbered.
export function routeForRole(role) {
  const steps = ROUTES[role] ?? ROUTES.agent;
  let n = 0;
  return steps.map((step) =>
    step.kind === 'required' ? { ...step, order: ORDINALS[n++] } : { ...step, order: null }
  );
}

export const ROLE_ICONS = { agent: 'user', merchant: 'store', customer: 'phone' };

export const INCIDENT_ICONS = {
  phone_scam: 'phone',
  wrong_transfer: 'route',
  account_access: 'lock',
  disputed_cashout: 'scales'
};

// Proof each role is asked to gather. Only an agent has a distributor step.
const BASE_PROOF = ['SMS screenshot', 'Receipt', 'Call log screenshot'];

export const ROLE_PROOF = {
  agent: [...BASE_PROOF, 'Distributor contact note'],
  merchant: BASE_PROOF,
  customer: BASE_PROOF
};

export const DISPUTE_RULE =
  'Under MFS Regulations 2022, providers must resolve disputes within ten working days.';

export const NEVER_DOES = [
  'Does not move money',
  'Does not freeze wallets',
  'Does not file automatically'
];
