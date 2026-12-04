import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import AboutDrawer from './AboutDrawer';
import Badge from './Badge';
import Icon, { IconSprite } from './Icon';
import { useCase } from '../state/CaseContext';
import { INCIDENT_TYPES } from '../data/demoCase';
import { formatBDT } from '../data/format';

const NAV = [
  { to: '/', label: 'Dashboard', icon: 'list', end: true },
  { to: '/new', label: 'New case', icon: 'document' },
  { to: '/evidence', label: 'Evidence vault', icon: 'lock' },
  { to: '/summary', label: 'Case summary', icon: 'scales' },
  { to: '/escalation', label: 'Escalation tracker', icon: 'route' }
];

function Logo() {
  return (
    <svg className="logo-mark" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--teal-dk)" />
      <path
        d="M16 6.500l8 3v6.200c0 5-3.600 8.400-8 9.800-4.400-1.400-8-4.800-8-9.800V9.500z"
        fill="none"
        stroke="var(--white)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12.500 16l2.500 2.500 4.500-5"
        fill="none"
        stroke="var(--teal)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AppShell() {
  const { state } = useCase();
  const [aboutOpen, setAboutOpen] = useState(false);
  const closeAbout = useCallback(() => setAboutOpen(false), []);
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  // Each screen starts at the top.
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="page">
      <IconSprite />
      <div className="app-frame">
        <aside className="sidebar">
          <NavLink to="/" className="brand" aria-label="Evidra, go to dashboard">
            <Logo />
            <span className="wordmark">Evidra</span>
          </NavLink>

          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-item${isActive ? ' is-active' : ''}`}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="sidebar-foot">
            <p className="never-asks">
              <Icon name="lock" size={16} />
              <span>Never asks for PIN, OTP or password</span>
            </p>
            <button type="button" className="about-link" onClick={() => setAboutOpen(true)}>
              <span>About this demo</span>
              <Icon name="chevron-right" size={16} />
            </button>
          </div>
        </aside>

        <div className="workspace">
          <header className="topbar">
            <div className="active-case">
              <span className="label">Active case</span>
              <span className="case-ref">{state.ref}</span>
              <span className="case-meta">
                {INCIDENT_TYPES[state.incidentType]} · {formatBDT(state.amountBDT)} · {state.provider}{' '}
                <span className="case-meta-note">({state.providerNote})</span>
              </span>
            </div>
            <Badge>Concept demo · fictional data</Badge>
          </header>

          <main className="main" ref={mainRef}>
            <Outlet />
          </main>
        </div>
      </div>

      <AboutDrawer open={aboutOpen} onClose={closeAbout} />
    </div>
  );
}
