/**
 * Pipeline — Kanban board (route "/pipeline").
 *
 * Frontend-only demo: leads come from the store; moving a card dispatches
 * UPDATE_LEAD_STAGE, which also logs a timeline event. Two ways to move a
 * lead: HTML5 drag-and-drop, or the "Move to" select on each card (fallback
 * for touch / keyboard users). Clicking a lead's name opens its detail page.
 */
import { useMemo, useState, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import { GripVertical } from 'lucide-react';
import { useStore } from '../lib/store';
import type { LeadSource, PipelineStage } from '../types';
import { Card, CategoryBadge } from '../components/ui';

// The 9 pipeline stages, in exact PRD order.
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

const SOURCES: LeadSource[] = ['Meta Ads', 'Google', 'Website', 'Walk-in', 'Referral'];

export default function Pipeline() {
  const { state, dispatch } = useStore();
  const [sourceFilter, setSourceFilter] = useState<'All' | LeadSource>('All');
  const [courseFilter, setCourseFilter] = useState<string>('All');
  const [counselorFilter, setCounselorFilter] = useState<string>('All');
  // id of the lead currently being dragged (also carried in dataTransfer).
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const counselorName = (id: string) =>
    state.counselors.find((c) => c.id === id)?.name ?? 'Unassigned';

  // Apply the three top filters, then group by stage.
  const visibleLeads = useMemo(
    () =>
      state.leads.filter(
        (l) =>
          (sourceFilter === 'All' || l.source === sourceFilter) &&
          (courseFilter === 'All' || l.course === courseFilter) &&
          (counselorFilter === 'All' || l.counselorId === counselorFilter),
      ),
    [state.leads, sourceFilter, courseFilter, counselorFilter],
  );

  const moveLead = (leadId: string, stage: PipelineStage) => {
    dispatch({ type: 'UPDATE_LEAD_STAGE', leadId, stage });
  };

  const onDrop = (e: DragEvent<HTMLDivElement>, stage: PipelineStage) => {
    e.preventDefault();
    const leadId = e.dataTransfer.getData('text/plain') || draggedId;
    if (leadId) moveLead(leadId, stage);
    setDraggedId(null);
  };

  const selectClass =
    'rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-700 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500';

  return (
    <div className="space-y-5">
      {/* Heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">Pipeline</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          Drag a card between stages, or use its “Move to” menu. Moves are saved to the demo
          store instantly.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Source
          <select
            className={selectClass}
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as 'All' | LeadSource)}
          >
            <option value="All">All sources</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Course
          <select
            className={selectClass}
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          >
            <option value="All">All courses</option>
            {state.courses.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Counselor
          <select
            className={selectClass}
            value={counselorFilter}
            onChange={(e) => setCounselorFilter(e.target.value)}
          >
            <option value="All">All counselors</option>
            {state.counselors.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <span className="ml-auto text-sm text-slate-500">
          {visibleLeads.length} of {state.leads.length} leads shown
        </span>
      </div>

      {/* Kanban columns — horizontal scroll, one column per stage */}
      <div className="flex items-start gap-3 overflow-x-auto pb-3">
        {STAGES.map((stage) => {
          const leads = visibleLeads.filter((l) => l.stage === stage);
          return (
            <div
              key={stage}
              className="w-64 shrink-0 rounded-xl bg-slate-100 p-2"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, stage)}
            >
              {/* Column header with count */}
              <div className="flex items-center justify-between px-2 pb-2 pt-1">
                <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                  {stage}
                </h2>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-inset ring-slate-200">
                  {leads.length}
                </span>
              </div>

              <div className="space-y-2">
                {leads.map((lead) => (
                  <Card
                    key={lead.id}
                    className="cursor-grab p-3 active:cursor-grabbing"
                  >
                    {/* Draggable wrapper: the card itself is the drag source. */}
                    <div
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', lead.id);
                        e.dataTransfer.effectAllowed = 'move';
                        setDraggedId(lead.id);
                      }}
                      onDragEnd={() => setDraggedId(null)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        {/* Name is the link — drag still works from the rest of the card. */}
                        <Link
                          to={`/leads/${lead.id}`}
                          className="text-sm font-semibold text-slate-900 hover:text-emerald-700 hover:underline"
                        >
                          {lead.name}
                        </Link>
                        <GripVertical size={15} className="shrink-0 text-slate-300" />
                      </div>
                      <div className="mt-1.5">
                        <CategoryBadge category={lead.category} score={lead.score} />
                      </div>
                      <p className="mt-2 text-xs text-slate-600">{lead.course}</p>
                      <p className="text-xs text-slate-500">
                        {lead.source} · {counselorName(lead.counselorId)}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">{lead.phone}</p>
                      {/* Fallback stage move (touch / keyboard friendly). */}
                      <label className="mt-2.5 block">
                        <span className="sr-only">Move {lead.name} to stage</span>
                        <select
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5 text-xs text-slate-600 focus:border-emerald-500 focus:outline-none"
                          value={lead.stage}
                          onChange={(e) =>
                            moveLead(lead.id, e.target.value as PipelineStage)
                          }
                        >
                          <option value="" disabled>
                            Move to…
                          </option>
                          {STAGES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </Card>
                ))}
                {leads.length === 0 && (
                  <p className="rounded-lg border border-dashed border-slate-300 px-3 py-4 text-center text-xs text-slate-400">
                    No leads here
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
