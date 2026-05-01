# OJO AI - Financial Narrative Engine Demo

OJO AI is an interactive frontend prototype that explores a simple idea: personal finance apps should explain money in language people actually read, not bury users in dashboards.

The demo simulates an Open Banking / PSD2 data flow and turns mock bank transactions into clear narrative insights. It was built as a portfolio case study inspired by an Upwork brief titled **"Personal Finance Snapshot App (Open Banking + AI Digest)"**, posted on May 1, 2026.

**Live demo:** [ojo-app-final.vercel.app](https://ojo-app-final.vercel.app)

## Why This Exists

The original brief focused on financially disengaged users: people who find traditional budgeting apps too complex or time-consuming. The product direction was "low friction, high insight": a weekly AI-generated digest that helps users understand spending and saving habits in plain language, not charts and spreadsheets.

OJO AI demonstrates that direction through a small, polished prototype:

- Raw financial data is shown as a PSD2-style JSON payload.
- A simulated narrative engine processes the transactions.
- The final dashboard presents plain-language insights, alerts, and behavioral context.

The proposal behind this prototype framed the product as an interpretation problem, not only a technical integration problem. The key layers were:

- **Data layer**: Open Banking / API connection.
- **Insight engine**: pattern detection plus AI logic.
- **Delivery layer**: weekly digest and triggers people actually read.

## Screenshots

| Scenario selection | PSD2 payload |
| --- | --- |
| ![OJO AI scenario selection](public/screenshots/01-scenario-selection-full.png) | ![PSD2 payload preview](public/screenshots/02-psd2-payload-full.png) |

| Processing engine | Narrative dashboard |
| --- | --- |
| ![Simulated OJO processing engine](public/screenshots/03-processing-engine-full.png) | ![Narrative financial dashboard](public/screenshots/04-narrative-dashboard-full.png) |

## Demo Scenarios

The prototype includes three financial situations:

- **Duplicate charges**: identifies repeated subscription payments and frames them as immediately recoverable value.
- **Coffee micro-spending**: groups small recurring purchases and projects their annual impact.
- **High savings rate**: recognizes disciplined behavior and turns financial progress into positive reinforcement.

## Features

- Interactive scenario selection
- Mock Open Banking / PSD2 transaction payloads
- Simulated AI processing terminal
- Narrative financial dashboard
- Duplicate transaction highlighting
- UX insight bubbles explaining design decisions
- Responsive React UI with motion transitions

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## What Is Simulated

This is a frontend prototype, not a production financial app.

- Bank data is mocked.
- Open Banking integrations are simulated.
- AI-generated insights are predefined.
- No real accounts, credentials, or personal financial data are processed.

## Product Direction

If extended into a real MVP, the next layer would include:

- Open Banking integration through PSD2-compatible providers
- A backend ingestion and normalization pipeline
- An anomaly and pattern detection service
- LLM-based insight generation
- A weekly digest experience through email, web, or mobile
- User testing around insight relevance and digest frequency

The strategic risks to validate early would be bank-connection friction, quality of insights, and whether a weekly digest creates enough recurring value.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Run checks:

```bash
npm run typecheck
npm run lint
```

Build for production:

```bash
npm run build
```

## Case Study

For the product and portfolio story behind this prototype, see [CASE_STUDY.md](./CASE_STUDY.md).
