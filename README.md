# AdmitAI — Frontend-Only Demo

> **The AI Chief Admissions Officer for coaching institutes in India.**
> AdmitAI runs the full admissions growth loop — **Attract → Qualify →
> Nurture → Book → Convert → Onboard → Retain → Upsell → Refer** — answering
> enquiries instantly on every channel, scoring and prioritising leads,
> recommending the next best action, and preparing campaigns, content and
> follow-ups for owner approval.
>
> This is a **pitch demo**: a working React frontend with **no backend, no API
> calls, no real WhatsApp, and no real data**. Every institute, student,
> phone number, fee and conversation in the app is clearly-labelled
> **sample data**, and every AI behaviour is **simulated** — created to show
> the client how the product would work.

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

## Design system

The UI follows a single shared design system — see **[DESIGN.md](DESIGN.md)**
for the full token reference. In short: light premium SaaS look (no gradients,
no dark mode), one accent (**emerald**; amber/red for status only), slate-50
page background, `rounded-2xl` cards with the soft `shadow-card` token,
`px-8 py-8` page shell at `max-w-[1400px]`, Inter typography (page titles
24–28px semibold, card titles 15px, body 14px, secondary 13px), and shared
components (`Card`, `CardHeader`, `Btn`, badges, `BarRow`) from
`src/components/ui.tsx` — pages use those instead of one-off styling.

## What to show the client (guided pitch flow)

1. **Dashboard (`/`)** — the Chief Admissions Officer's morning view: the
   growth-loop strip, **God Mode** (today's computed revenue opportunity from
   the sample leads, with an **Execute recommendations** approval modal —
   approving only queues items in the demo; nothing is sent), KPIs, funnel,
   leads by source, today's priority actions.
2. **Growth Advisor (`/advisor`)** — strategic recommendations for the owner.
3. **Omnichannel Inbox (`/inbox`)** — one inbox for WhatsApp, website chat,
   Instagram DM, email and missed-call voice, with channel filters, a unified
   student profile across channels, and a simulated Counselor Copilot panel.
   Switch to **"Try the AI — chat as a parent"**: type as a parent, e.g.
   *"Hi, I want NEET coaching for my daughter in Class 12"*, ask about fees,
   then *"book a demo"* and tap a slot — it actually books a demo and creates
   a lead. Try *"I want a discount"* or *"STOP"* to see escalation and
   opt-out handling.
4. **Pipeline (`/pipeline`)** — Kanban across the 9 PRD stages; drag a card
   (or use "Move to") and watch the stage change stick.
5. **Next Actions (`/actions`)** — the intelligence layer's ranked next-best
   action for every open lead, with reason, best time and expected value.
6. **Lead detail (`/leads/:id`)** — **Deep Student Intelligence Profile
   (simulated)**: intent, urgency, budget signal, persona (parent-led vs
   student-led), objections, engagement, conversion probability and risk;
   **Fee & offer intelligence**; **Counselor Copilot (simulated)** with a
   suggested reply, objection tip, call-notes summary and follow-up draft;
   plus the score breakdown (PRD §8.6 signals), timeline and full thread with
   AI source citations.
7. **Demo Classes (`/demos`)** — slot grid, bookings, mark attended/no-show.
8. **Campaigns (`/campaigns`)** — campaign performance and ROI (sample).
9. **Knowledge Base (`/knowledge`)** — edit a fee range or FAQ answer; the
   simulated AI answers from the published entries only.
10. **Content Studio (`/studio`)** — AI-drafted content, owner-approved
    before anything is published.
11. **Follow-ups (`/sequences`)** — pause/resume/clone the PRD §8.5 sequences.
12. **Retention (`/retention`)** — enrolled-student retention, upsell and
    referral view (sample).
13. **Reports (`/reports`)** — trend chart, source/campaign/counselor tables,
    working CSV export of the sample leads.
14. **Settings (`/settings`)** — WhatsApp shown honestly as **"Demo — not
    connected"**, roles matrix, **Guardrails**, the **Audit log (sample)**,
    and **Reset demo data**.

All changes persist in the browser (localStorage key `admitai-demo-v1`) and
can be reset from Settings.

## The six AI layers

| Layer | What it does in the product | Where it shows in this demo |
|---|---|---|
| **Conversation** | Answers enquiries on WhatsApp, website chat, Instagram, email and voice, in the parent's language | Omnichannel Inbox + Try-the-AI simulator (rule-based, simulated) |
| **Knowledge** | Grounds every answer in the institute's approved courses, batches, fees and FAQs — with source citations | Knowledge Base; citations under AI messages |
| **Decision** | Scores leads, infers intent/urgency/persona/objections, predicts conversion and risk, picks the next best action | `src/lib/intelligence.ts`; Dashboard God Mode, Next Actions, Lead Detail intelligence profile |
| **Execution** | Books demos, sends follow-ups and reminders, runs campaigns — always behind owner approval for sensitive actions | Demo Classes, Follow-ups, Campaigns, Execute-recommendations modal |
| **Learning** | Learns which campaigns, pitches and timings convert, and feeds that back into decisions | Campaigns ROI, Reports, Growth Advisor |
| **Governance** | Guardrails, approvals, opt-out enforcement and a full audit log of every AI action | Settings → Guardrails + Audit log |

## Guardrails

- **Approval required** for discounts, broadcasts and price changes — the AI
  prepares, the owner approves; nothing is published or messaged without
  owner approval.
- **Opt-out (STOP) is enforced instantly** — automation halts and the lead is
  flagged "do not message".
- **AI answers only from the approved knowledge base** — no fabricated fees,
  discounts, results or ranks; anything unknown escalates to a counselor.
- **DPDP consent-first messaging** — no outreach without recorded consent.
- **Every AI action, recommendation and data change is audit-logged.**

## Architecture map

```
src/
├── types.ts            # Single source of truth: Lead, Conversation (with
│                       # optional channel), Message, DemoBooking, Course,
│                       # Batch, FAQ, Sequence…
├── data/
│   └── sampleData.ts   # ALL sample data (flagged SAMPLE), incl. campaigns,
│                       # multi-channel conversations and the audit log.
│                       # Replace with API.
├── lib/
│   ├── aiEngine.ts     # CONVERSATION layer — RULE-BASED simulated AI
│   │                   # counselor (not a real LLM). Keyword matching +
│   │                   # qualification flow + escalation rules from PRD
│   │                   # §8.2. Never invents fees/discounts.
│   ├── intelligence.ts # DECISION layer (simulated) — getSignals(),
│   │                   # intelligenceProfile(), nextBestAction(),
│   │                   # allActions(), feeOfferAdvice(), formatINR().
│   │                   # Pure functions over a Lead; pages never re-derive
│   │                   # scoring logic themselves.
│   └── store.tsx       # React context + useReducer, persisted to localStorage.
│                       # Actions: updateLeadStage, addMessage, bookDemo,
│                       # markDemoAttended/NoShow, assignCounselor,
│                       # toggleSequence, updateKnowledgeItem, addLead, resetDemo.
├── components/
│   ├── Layout.tsx      # Grouped sidebar (Overview / Admissions /
│   │                   # Intelligence / Students / Settings) + "DEMO —
│   │                   # frontend only" banner on every page.
│   └── ui.tsx          # Shared Card, badges, buttons, ticks, bars.
└── pages/              # One file per route: Dashboard, Advisor, Inbox,
                        # Pipeline, Actions, LeadDetail, Demos, Campaigns,
                        # Knowledge, Studio, Sequences, Retention, Reports,
                        # Settings. Pages only talk to useStore(), aiEngine
                        # and intelligence.
```

**Design:** slate-50/white background, emerald-600 primary (the single accent),
amber/red for status only, rounded-2xl cards, Inter font. No gradients.
Full tokens in DESIGN.md (see "Design system" above).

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
3. **Replace the decision layer's heuristics.** `src/lib/intelligence.ts`
   is pure functions over a `Lead`; swap the rule-based inference for a real
   model/service behind the same function signatures
   (`intelligenceProfile`, `nextBestAction`, `feeOfferAdvice`).
4. **Replace sample data.** Delete `src/data/sampleData.ts` once the API
   serves real institutes, leads and conversations. The localStorage
   persistence in `store.tsx` should be removed at the same time (or kept
   only as an offline cache).
5. **Connect the channels.** The Settings page already has the honest
   "not connected" state — wire it to the WhatsApp Business Cloud API
   onboarding flow and Meta Lead Ads; add website-chat, Instagram, email and
   voice providers behind the same `Conversation.channel` shape. The Inbox,
   Sequences and Demos pages already model the message/booking shapes the
   APIs need.
6. **Auth & roles.** Add login (Supabase Auth or similar) and enforce the
   Owner/Manager/Counselor/Viewer matrix already shown in Settings.

## Honesty rules built into the demo

- A **"DEMO — frontend only, sample data"** banner sits on every page.
- WhatsApp status reads **"Demo — not connected"** — never "connected".
- The AI is labelled **simulated / rule-based**; it answers only from the
  approved knowledge base and cites its source on every reply.
- Intelligence outputs are labelled **simulated/sample** wherever they appear
  (God Mode totals, conversion probabilities, fee advice, copilot drafts).
- Approving a prepared action only marks it **"Queued (demo — nothing is
  sent)"** — nothing is published or messaged without owner approval, and in
  this demo nothing is sent at all.
- No fees, discounts, results or ranks are ever invented; anything the
  knowledge base cannot answer escalates to a counselor.
- "STOP" immediately stops automation and marks the lead opted out.
