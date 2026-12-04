# Evidra — concept demo

A front-end-only prototype of an evidence and dispute workflow for mobile financial
service agents and small merchants. It runs entirely in the browser on fictional data:
no backend, no API calls, no storage. A page refresh resets it to the seeded case.

```
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

## What is built and what is planned

Built: this clickable prototype (dashboard, new case wizard, evidence vault, case summary,
escalation tracker).

Planned, and labelled "Planned" in the interface: OCR extraction, the secure backend,
language-model drafting and the rules engine. The demo simulates these with seeded values.

## Where things live

- `src/data/demoCase.js` — the single fictional case every screen reads from
- `src/data/routing.js` — role → escalation route lookup
- `src/state/CaseContext.jsx` — in-memory state (React context + reducer)
- `src/screens/` — the five screens
- `src/data/faq.js` — the "About this demo" drawer content

Evidra is not affiliated with Bangladesh Bank or any provider. DemoPay is fictional.
