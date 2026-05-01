# OJO AI Case Study

## Context

This prototype was created as part of a portfolio-ready response to an Upwork opportunity titled **"Personal Finance Snapshot App (Open Banking + AI Digest)"**, posted on May 1, 2026. The client wanted to validate a concept before full development: a lightweight consumer finance app that connects to bank accounts through Open Banking APIs and generates an AI-powered weekly digest of spending and saving habits.

The project was scoped as a fixed-price advisory and prototyping engagement with a $1,000 client budget and an estimated duration of one to three months. The requested work was consultative: validate the concept, de-risk the technical architecture, and design the AI layer before moving into engineering.

The core product challenge was not only technical. It was behavioral. The target user was financially disengaged, meaning the product had to deliver value without asking users to study dashboards, configure complex budgets, or spend time interpreting data.

The guiding product phrase was:

> low friction, high insight

Another important phrase from the brief was:

> a product people actually read every week

## Problem

Most personal finance tools assume users want control panels, charts, categories, and manual analysis. That often creates friction for the very users who need help most.

The problem to solve:

- Users do not consistently engage with complex finance apps.
- Raw transaction data is difficult to interpret.
- Dashboards can show information without making it feel actionable.
- Financial insights need to be specific, timely, and easy to understand.

In my proposal, I framed the project as an interpretation product rather than simply a finance app. The main risks I called out were:

- Bank-connection friction, especially around trust and UX.
- Insight quality, because many financial "insights" are too generic to matter.
- Recurrence risk, because a weekly digest only works if it creates immediate value.

## Proposed Solution

OJO AI explores a narrative-first interface for personal finance. Instead of asking the user to inspect charts, the system interprets transaction patterns and explains what matters in plain language.

The proposed system was organized into three layers:

1. Data layer: Open Banking connections and API ingestion.
2. Insight engine: pattern detection, anomaly logic, and AI interpretation.
3. Delivery layer: digest format, triggers, and recurring user touchpoints.

The prototype demonstrates a possible flow:

1. Receive a PSD2-style transaction payload.
2. Analyze transaction patterns.
3. Detect anomalies, recurring behaviors, or positive financial signals.
4. Translate those findings into human-readable insight.
5. Present the result as a digest-like dashboard.

## Prototype Scope

The goal was to demonstrate product thinking and execution speed, not to build a production banking integration.

The live demo attached to the proposal positioned OJO as a functional exploration of the interpretation layer: turning transactional data into clear, actionable narrative.

Live prototype: [ojo-app-final.vercel.app](https://ojo-app-final.vercel.app)

Included:

- A frontend-only interactive experience
- Three realistic financial scenarios
- A simulated processing layer
- A narrative dashboard
- UX explanations embedded into the experience

Not included:

- Real Open Banking connections
- Real AI inference
- Authentication
- Backend storage
- Production compliance flows

## Scenarios

### Duplicate Charges

This scenario shows immediate, tangible value. The system identifies duplicate Netflix and Spotify charges and frames the insight around money the user may be able to recover.

Why it matters: users understand financial value quickly when the product finds a concrete mistake.

### Coffee Micro-Spending

This scenario groups small coffee purchases into a larger behavioral pattern. A single coffee does not feel significant, but repeated purchases become meaningful when projected annually.

Why it matters: the product makes invisible habits visible without shaming the user.

### High Savings Rate

This scenario recognizes a positive financial pattern: a strong savings rate. Instead of only warning about problems, the product reinforces good behavior.

Why it matters: financial products can build trust by celebrating progress, not only flagging risk.

## UX Rationale

The interface is intentionally staged:

- **Scenario selection** makes the demo easy to understand.
- **JSON payload view** creates technical credibility and shows the data source.
- **Processing terminal** dramatizes transformation from raw data to insight.
- **Narrative dashboard** demonstrates the final user value.
- **UX insight bubbles** explain why certain product decisions were made.

The design goal is that the user feels:

> this understands my money without making me work for it

## Technical Approach

The project is implemented as a React and TypeScript frontend with mock data embedded in the application. Framer Motion is used to make the flow feel guided and alive, while Tailwind CSS provides fast layout and styling primitives.

Current architecture:

- `src/App.tsx`: application state, mock data, view components, animations, and dashboard logic
- `src/main.tsx`: React entry point
- `src/index.css`: Tailwind imports
- `public/ojo-og.jpg`: social preview image

Future production architecture could include:

- Frontend: React or mobile app for digest consumption
- Backend: Node.js or Python service for ingestion and orchestration
- Banking APIs: PSD2/Open Banking provider such as Belvo or a regional equivalent
- Database: PostgreSQL for normalized transactions and user preferences
- AI layer: LLM-generated summaries with deterministic guardrails
- Jobs: weekly digest generation and notification scheduling

The first engineering blueprint would likely define:

- Account connection and consent flow.
- Transaction ingestion and categorization.
- Rules for detecting duplicate charges, recurring habits, and meaningful changes.
- LLM prompt and response guardrails.
- Weekly digest generation.
- Feedback loops to improve relevance.

## Portfolio Takeaway

OJO AI is a compact product prototype that shows the intersection of UX, fintech, and AI. It demonstrates how a technical financial concept can be translated into a user-facing experience that feels simple, specific, and useful.

Short pitch:

> Converts financial transactions into clear decisions using narrative AI.

Technical pitch:

> A React + TypeScript frontend that simulates a financial data pipeline, transforming mock Open Banking transactions into narrative insights with a polished interactive UX.

## Limitations And Risks

This prototype makes several assumptions that would need validation:

- Weekly digests may or may not be the right frequency.
- Users may need personalization for insights to feel relevant.
- Open Banking coverage, reliability, and compliance vary by market.
- AI-generated financial explanations require strong guardrails.
- Engagement depends on the quality of the insight, not just the interface.

## Next Steps

- Connect the prototype to a real transaction ingestion layer.
- Replace predefined narratives with generated insights.
- Add a rules engine for deterministic anomaly detection.
- Validate digest format with target users.
- Explore email and mobile-first delivery.
- Define compliance boundaries for financial advice versus financial education.
