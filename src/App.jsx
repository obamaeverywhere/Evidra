import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CaseProvider } from './state/CaseContext';
import AppShell from './components/AppShell';
import Dashboard from './screens/Dashboard';
import NewCase from './screens/NewCase';
import EvidenceVault from './screens/EvidenceVault';
import CaseSummary from './screens/CaseSummary';
import EscalationTracker from './screens/EscalationTracker';

// HashRouter keeps every route working on a plain static host and after a refresh.
export default function App() {
  return (
    <CaseProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<Dashboard />} />
            <Route path="new" element={<NewCase />} />
            <Route path="evidence" element={<EvidenceVault />} />
            <Route path="summary" element={<CaseSummary />} />
            <Route path="escalation" element={<EscalationTracker />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </CaseProvider>
  );
}
