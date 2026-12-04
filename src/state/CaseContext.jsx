import { createContext, useContext, useMemo, useReducer } from 'react';
import { demoCase, INITIAL_EVIDENCE_COUNT } from '../data/demoCase';

// In-memory only. Nothing is written to storage, so a refresh returns to the seed.
const initialState = {
  ...demoCase,
  evidenceCount: INITIAL_EVIDENCE_COUNT, // how many seeded evidence items are in the vault
  maskSensitive: false,
  draftLang: 'en'
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.role };
    case 'SET_PROVIDER':
      return { ...state, provider: action.provider };
    case 'SET_INCIDENT_TYPE':
      return { ...state, incidentType: action.incidentType };
    case 'SET_DETAIL':
      return { ...state, [action.field]: action.value };
    case 'ADD_EVIDENCE':
      // Adds the next seeded item; there is no real upload.
      return { ...state, evidenceCount: Math.min(state.evidenceCount + 1, state.evidence.length) };
    case 'CONFIRM_FIELD':
      return {
        ...state,
        extracted: state.extracted.map((f) =>
          f.field === action.field ? { ...f, confirmed: true } : f
        )
      };
    case 'CONFIRM_ALL':
      return { ...state, extracted: state.extracted.map((f) => ({ ...f, confirmed: true })) };
    case 'TOGGLE_MASK':
      return { ...state, maskSensitive: !state.maskSensitive };
    case 'EDIT_DRAFT':
      return { ...state, draft: { ...state.draft, [action.lang]: action.text } };
    case 'SET_DRAFT_LANG':
      return { ...state, draftLang: action.lang };
    case 'ADD_ESCALATION_ROW':
      return { ...state, escalation: [...state.escalation, action.row] };
    default:
      return state;
  }
}

const CaseContext = createContext(null);

export function CaseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <CaseContext.Provider value={value}>{children}</CaseContext.Provider>;
}

export function useCase() {
  const ctx = useContext(CaseContext);
  if (!ctx) throw new Error('useCase must be used inside <CaseProvider>');
  return ctx;
}
