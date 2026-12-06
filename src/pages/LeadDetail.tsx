/**
 * Lead detail (route "/leads/:id").
 *
 * Frontend-only demo: the lead, its conversation and its timeline all come
 * from the store (sample data). Notes, counselor assignment and stage
 * changes dispatch store actions and are persisted to localStorage by the
 * store — no API calls anywhere. WhatsApp is not connected in this demo,
 * so the WhatsApp action is deliberately disabled.
 */
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bot, CalendarCheck, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useStore } from '../lib/store';
import { scoringTable } from '../data/sampleData';
import type { PipelineStage } from '../types';
import { Btn, Card, CardHeader, CategoryBadge, SampleTag, StagePill, Ticks } from '../components/ui';

const STAGES: PipelineStage[] = [
  'New enquiry',
  'Contacted',
  'Qualified',
  'Demo booked',
  'Demo attended',
  'Fee discussion',
  'Enrolled',
  'Lost',
  'Invalid',
];

/** Short date/time for chat bubbles and timeline rows. */
function fmtTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function LeadDetail() {
  const { id } = useParams<{ id: string }>();
  const { state, dispatch } = useStore();
  const [noteText, setNoteText] = useState('');

  const lead = state.leads.find((l) => l.id === id);

  if (!lead) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-bold text-slate-900">Lead not found</h1>
        <p className="text-sm text-slate-500">
          No lead with id “{id}” exists in the demo data. It may have been removed by a demo
          reset.
        </p>
        <Link
          to="/pipeline"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft size={15} /> Back to pipeline
        </Link>
      </div>
    );
  }

  const conversation = state.conversations.find((c) => c.leadId === lead.id);
  const events = [...state.timeline]
    .filter((t) => t.leadId === lead.id)
    .sort((a, b) => b.time.localeCompare(a.time));
  const counselor = state.counselors.find((c) => c.id === lead.counselorId);

  const addNote = () => {
    const note = noteText.trim();
    if (!note) return;
    dispatch({ type: 'ADD_NOTE', leadId: lead.id, note });
    setNoteText('');
  };

  const selectClass =
    'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-700 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500';

  // Profile fields shown in the header card.
  const profile: Array<[string, string]> = [
    ['Class', lead.classLevel],
    ['Target year', String(lead.targetYear)],
    ['Preferred timing', lead.timing ?? 'Not specified'],
    ['Location', lead.location],
    ['Email', lead.email ?? 'Not provided'],
    ['Enquired on', fmtDate(lead.createdAt)],
    ['Last activity', fmtDate(lead.lastActivityAt)],
  ];

  return (
    <div className="space-y-5">
      {/* Back link */}
      <Link
        to="/pipeline"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-emerald-700"
      >
        <ArrowLeft size={15} /> Back to pipeline
      </Link>

      {/* Header card */}
      <Card className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-slate-900">{lead.name}</h1>
              <CategoryBadge category={lead.category} score={lead.score} />
              <StagePill stage={lead.stage} />
              {/* Consent / opt-out badge — opted-out leads must never be messaged. */}
              {lead.optedOut ? (
                <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-700 ring-1 ring-inset ring-red-200">
                  Opted out — do not message
                </span>
              ) : (
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                  {lead.consent}
                </span>
              )}
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Phone size={14} className="text-slate-400" /> {lead.phone}
              </span>
              {lead.email && (
                <span className="inline-flex items-center gap-1">
                  <Mail size={14} className="text-slate-400" /> {lead.email}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} className="text-slate-400" /> {lead.location}
              </span>
            </p>
            <p className="mt-1 text-sm text-slate-600">
              {lead.course} · via {lead.source} ({lead.campaign}) · Counselor:{' '}
              {counselor?.name ?? 'Unassigned'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-medium text-slate-500">Lead score</p>
            <p className="text-3xl font-bold text-slate-900">
              {lead.score}
              <span className="text-base font-medium text-slate-400"> / 100</span>
            </p>
            <SampleTag />
          </div>
        </div>

        {/* Profile fields */}
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-slate-100 pt-4 sm:grid-cols-3 lg:grid-cols-4">
          {profile.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                {label}
              </dt>
              <dd className="mt-0.5 text-sm text-slate-800">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Score breakdown + PRD scoring table */}
        <Card>
          <CardHeader
            title="Score breakdown"
            subtitle="Which signals built this score (PRD §8.6)"
            right={<SampleTag />}
          />
          <div className="space-y-4 px-5 py-4">
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                Signals on this lead
              </p>
              {lead.scoreSignals.length > 0 ? (
                <ul className="space-y-1.5">
                  {lead.scoreSignals.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      {s}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">No scoring signals recorded yet.</p>
              )}
            </div>
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                Scoring table (reference)
              </p>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-slate-100">
                  {scoringTable.map((row) => (
                    <tr key={row.signal}>
                      <td className="py-1.5 pr-3 text-slate-700">{row.signal}</td>
                      <td className="py-1.5 text-right font-semibold text-slate-900">
                        {row.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Timeline */}
        <Card>
          <CardHeader title="Timeline" subtitle="Newest first" right={<SampleTag />} />
          <ul className="space-y-3 px-5 py-4">
            {events.map((e) => (
              <li key={e.id} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                <div>
                  <p className="text-sm text-slate-700">{e.text}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {e.actor} · {fmtTime(e.time)}
                  </p>
                </div>
              </li>
            ))}
            {events.length === 0 && (
              <li className="text-sm text-slate-500">No timeline events for this lead yet.</li>
            )}
          </ul>
        </Card>
      </div>

      {/* Conversation — WhatsApp-style bubbles */}
      <Card>
        <CardHeader
          title="WhatsApp conversation"
          subtitle={
            conversation
              ? conversation.handledBy === 'ai'
                ? 'Handled by AdmitAI'
                : 'Counselor has taken over'
              : 'No conversation yet'
          }
          right={<SampleTag />}
        />
        <div className="space-y-3 bg-slate-50 px-5 py-4">
          {conversation ? (
            conversation.messages.map((m) => {
              const outbound = m.direction === 'outbound';
              const isAi = m.sender === 'ai';
              return (
                <div key={m.id} className={`flex ${outbound ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[75%] rounded-xl px-3.5 py-2.5 text-sm shadow-sm ${
                      outbound ? 'rounded-br-sm bg-emerald-100 text-slate-800' : 'rounded-bl-sm bg-white text-slate-800 ring-1 ring-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {isAi && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                          <Bot size={10} /> AI
                        </span>
                      )}
                      {m.sender === 'counselor' && (
                        <span className="text-[11px] font-semibold text-slate-500">
                          Counselor
                        </span>
                      )}
                    </div>
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    {/* Source citation under AI messages (PRD §8.3 audit trail). */}
                    {isAi && m.source && (
                      <p className="mt-1.5 text-[11px] italic leading-snug text-slate-500">
                        Source: {m.source}
                        {m.confidence !== undefined &&
                          ` · Confidence ${Math.round(m.confidence * 100)}%`}
                      </p>
                    )}
                    <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-400">
                      {fmtTime(m.time)}
                      {outbound && <Ticks status={m.status} />}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="py-4 text-center text-sm text-slate-500">
              No WhatsApp thread for this lead yet.
            </p>
          )}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Notes */}
        <Card>
          <CardHeader title="Notes" subtitle="Saved to this lead" right={<SampleTag />} />
          <div className="space-y-4 px-5 py-4">
            {lead.notes.length > 0 ? (
              <ul className="space-y-2">
                {lead.notes.map((n, i) => (
                  <li
                    key={`${i}-${n.slice(0, 12)}`}
                    className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700"
                  >
                    {n}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No notes yet.</p>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') addNote();
                }}
                placeholder="Add a note…"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
              <Btn onClick={addNote} disabled={noteText.trim() === ''}>
                Add note
              </Btn>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <Card>
          <CardHeader title="Actions" subtitle="Counselor actions for this lead" />
          <div className="space-y-4 px-5 py-4">
            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:${lead.phone}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
              >
                <Phone size={15} /> Call {lead.phone}
              </a>
              <Btn variant="secondary" disabled>
                <MessageSquare size={15} /> WhatsApp
              </Btn>
              <Link
                to="/demos"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 transition hover:bg-slate-50"
              >
                <CalendarCheck size={15} /> Book demo
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Demo — WhatsApp not connected. WhatsApp messages are simulated sample threads only.
            </p>

            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">
                Assign counselor
              </span>
              <select
                className={selectClass}
                value={lead.counselorId}
                onChange={(e) =>
                  dispatch({ type: 'ASSIGN_COUNSELOR', leadId: lead.id, counselorId: e.target.value })
                }
              >
                {state.counselors.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.role})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">Change stage</span>
              <select
                className={selectClass}
                value={lead.stage}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_LEAD_STAGE',
                    leadId: lead.id,
                    stage: e.target.value as PipelineStage,
                  })
                }
              >
                {STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </Card>
      </div>
    </div>
  );
}
