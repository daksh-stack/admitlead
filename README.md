# AdmitAI — Frontend-Only Demo

> **An AI WhatsApp admissions counselor for coaching institutes in India.**
> This is a **pitch demo**: a working React frontend with **no backend, no API
> calls, no real WhatsApp, and no real data**. Every institute, student,
> phone number, fee and conversation in the app is clearly-labelled
> **sample data** created to show the client how the product would work.

Sample institute: **Apex NEET Academy, Indore** (fictional).

---

## How to run

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build (must pass clean)
npm run preview  # serve the production build locally
```

Requires Node 18+ and npm. No environment variables, no accounts, no keys.

## What to show the client (guided pitch flow)

1. **Dashboard (`/`)** — owner view: enquiries, first-response time,
   demos, enrollments, funnel, leads by source, today's priority actions.
2. **Inbox (`/inbox`) → "Try the AI — chat as a parent"** — the star of the
   demo. Type as a parent, e.g. *"Hi, I want NEET coaching for my daughter
   in Class 12"*, ask about fees, then *"book a demo"* and tap a slot —
   it actually books a demo and creates a lead. Try *"I want a discount"*
   or *"STOP"* to see escalation and opt-out handling.
3. **Pipeline (`/pipeline`)** — Kanban across the 9 PRD stages; drag a card
   (or use "Move to") and watch the stage change stick.
4. **Lead detail (`/leads/:id`)** — score breakdown (PRD §8.6 signals),
   immutable timeline, full WhatsApp thread with AI source citations.
5. **Demo Classes (`/demos`)** — slot grid, bookings, mark attended/no-show.
6. **Follow-ups (`/sequences`)** — pause/resume/clone the PRD §8.5 sequences.
7. **Knowledge Base (`/knowledge`)** — edit a fee range or FAQ answer; the
   simulated AI answers from the published entries only.
8. **Reports (`/reports`)** — trend chart, source/campaign/counselor tables,
   working CSV export of the sample leads.
9. **Settings (`/settings`)** — WhatsApp shown honestly as **"Demo — not
   connected"**, roles matrix, and **Reset demo data**.

All changes persist in the browser (localStorage key `admitai-demo-v1`) and
can be reset from Settings.

## Architecture map

```
src/
├── types.ts            # Single source of truth: Lead, Conversation,
│                       # Message, DemoBooking, Course, Batch, FAQ, Sequence…
├── data/
│   └── sampleData.ts   # ALL sample data (flagged SAMPLE). Replace with API.
├── lib/
│   ├── aiEngine.ts     # RULE-BASED simulated AI counselor (not a real LLM).
│   │                   # Keyword matching + qualification flow + escalation
│   │                   # rules from PRD §8.2. Never invents fees/discounts.
│   └── store.tsx       # React context + useReducer, persisted to localStorage.
│                       # Actions: updateLeadStage, addMessage, bookDemo,
│                       # markDemoAttended/NoShow, assignCounselor,
│                       # toggleSequence, updateKnowledgeItem, addLead, resetDemo.
├── components/
│   ├── Layout.tsx      # Sidebar + "DEMO — frontend only" banner on every page.
│   └── ui.tsx          # Shared Card, badges, buttons, ticks, bars.
└── pages/              # One file per route (Dashboard, Pipeline, Inbox,
                        # LeadDetail, Demos, Sequences, Knowledge, Reports,
                        # Settings). Pages only talk to useStore() + aiEngine.
```

**Design:** white/slate background, emerald-600 primary (WhatsApp-adjacent),
amber for Hot leads, rounded-xl cards, Inter font. No purple/blue gradients.

## How to upgrade to a real backend

The demo is structured so the upgrade is a data-source swap, not a rewrite:

1. **Replace the store with API calls.** Keep `src/lib/store.tsx`'s action
   names and state shape; implement them as `fetch` calls to the real API
   (e.g. `GET /leads`, `PATCH /leads/:id/stage`, `POST /demos/bookings`).
   Pages only use `useStore()`, so they do not change. Keep `src/types.ts`
   as the API contract — mirror it in the backend (FastAPI/Pydantic,
   Supabase, or any stack).
2. **Swap the AI engine.** Replace `generateReply()` in
   `src/lib/aiEngine.ts` with a call to a real LLM gateway that is
   constrained to the institute knowledge base (retrieval over published
   Courses/Batches/FAQs/Fees only), keeping the same `AiReply` return shape
   (`reply`, `qualification`, `scoreDelta`, `escalate`, `source`,
   `offersSlots`). Keep the escalation rules and the opt-out rule — they
   are product requirements (PRD §8.2), not demo conveniences.
3. **Replace sample data.** Delete `src/data/sampleData.ts` once the API
   serves real institutes, leads and conversations. The localStorage
   persistence in `store.tsx` should be removed at the same time (or kept
   only as an offline cache).
4. **Connect WhatsApp.** The Settings page already has the honest
   "not connected" state — wire it to the WhatsApp Business Cloud API
   onboarding flow and Meta Lead Ads; the Inbox, Sequences and Demos pages
   already model the message/booking shapes the API needs.
5. **Auth & roles.** Add login (Supabase Auth or similar) and enforce the
   Owner/Manager/Counselor/Viewer matrix already shown in Settings.

## Honesty rules built into the demo

- A **"DEMO — frontend only, sample data"** banner sits on every page.
- WhatsApp status reads **"Demo — not connected"** — never "connected".
- The AI is labelled **simulated / rule-based**; it answers only from the
  approved knowledge base and cites its source on every reply.
- No fees, discounts, results or ranks are ever invented; anything the
  knowledge base cannot answer escalates to a counselor.
- "STOP" immediately stops automation and marks the lead opted out.
