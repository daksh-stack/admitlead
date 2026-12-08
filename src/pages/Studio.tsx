/**
 * Studio page — route "/studio".
 *
 * AI Content Studio (SIMULATED): drafts are template-built ONLY from the
 * approved knowledge base already in the store (course, faculty and fee
 * fields). The AI cannot invent results, ranks, selections or faculty
 * credentials. Every draft needs institute approval, and broadcasts
 * require approval before sending — nothing sends in this demo.
 */
import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { useStore } from '../lib/store';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';
import type { ContentDraft, Course } from '../types';

const CONTENT_TYPES = [
  'WhatsApp broadcast',
  'Demo invitation',
  'Result announcement',
  'Faculty intro',
  'FAQ page copy',
  'Re-engagement message',
  'Course comparison one-pager',
] as const;

type ContentType = (typeof CONTENT_TYPES)[number];

function buildDraft(type: ContentType, course: Course, facultyName: string, facultyLine: string): string {
  const base = `${course.description} Fee range: ${course.feeRange}. Duration: ${course.duration}. Mode: ${course.mode}.`;
  switch (type) {
    case 'WhatsApp broadcast':
      return `Namaste! Admissions are open for ${course.name} at Apex NEET Academy, Indore. ${base} Reply to this message to book a free demo class. (Draft — approval required before sending.)`;
    case 'Demo invitation':
      return `You are invited to a free demo class for ${course.name}. ${base} Please reply with your preferred timing — Morning 7–10 AM or Evening 4–7 PM — and we will confirm your slot.`;
    case 'Result announcement':
      return `Result announcement — ${course.name}: [INSERT VERIFIED RESULT — student name, exam, score/rank, with written consent]. This template must only be published after the institute verifies the result and approves this exact text.`;
    case 'Faculty intro':
      return `Meet our faculty: ${facultyLine} Our ${course.name} teaching team covers the full syllabus with weekly tests and doubt sessions. ${base}`;
    case 'FAQ page copy':
      return `Frequently asked question — What does ${course.name} cover, and what are the fees? ${base} Exact fees, installments and any scholarship are confirmed by our counselor after a demo class.`;
    case 'Re-engagement message':
      return `Hi, you had enquired about ${course.name} at Apex NEET Academy, Indore. ${base} Would you like us to book a free demo class for you this week? Reply YES and we will share the available slots.`;
    case 'Course comparison one-pager':
      return `${course.name} — one-pager. Exam: ${course.exam}. Duration: ${course.duration}. Mode: ${course.mode}. ${course.description} Fee range: ${course.feeRange}. Faculty highlight: ${facultyName}. Next step: attend a free demo class before deciding.`;
    default:
      return base;
  }
}

export default function Studio() {
  const { state, dispatch } = useStore();
  const [contentType, setContentType] = useState<ContentType>('WhatsApp broadcast');
  const [courseId, setCourseId] = useState<string>(state.courses[0]?.id ?? '');
  const [draftText, setDraftText] = useState('');

  const course = state.courses.find((c) => c.id === courseId) ?? state.courses[0];
  const leadFaculty = state.faculty[0];
  const facultyLine = leadFaculty
    ? `${leadFaculty.name} — ${leadFaculty.subject} (${leadFaculty.qualification}, ${leadFaculty.experienceYears} years of experience). ${leadFaculty.bio}`
    : 'Faculty details are available in the approved knowledge base.';

  const generate = () => {
    if (!course) return;
    setDraftText(buildDraft(contentType, course, leadFaculty?.name ?? 'our faculty', facultyLine));
  };

  const saveDraft = () => {
    if (!course || !draftText.trim()) return;
    const draft: ContentDraft = {
      id: `draft-${Date.now()}`,
      type: contentType,
      courseName: course.name,
      text: draftText.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'Draft',
    };
    dispatch({ type: 'ADD_CONTENT_DRAFT', draft });
    setDraftText('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">AI Content Studio</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Draft institute content from the approved knowledge base only. <SampleTag>Simulated</SampleTag>
        </p>
      </div>

      <div className="rounded-lg border border-amber-200/70 bg-amber-50 px-4 py-2.5 text-[13px] leading-relaxed text-amber-800">
        <AlertTriangle className="mr-1.5 inline h-4 w-4 align-[-2px]" />
        AI cannot invent results, ranks, selections or faculty credentials — drafts are built only
        from the approved knowledge base and every factual claim must be institute-approved.
      </div>

      <Card className="p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[13px] font-medium text-slate-600">
            Content type
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentType)}
              className="mt-1 block h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {CONTENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-[13px] font-medium text-slate-600">
            Course
            <select
              value={course?.id ?? ''}
              onChange={(e) => setCourseId(e.target.value)}
              className="mt-1 block h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            >
              {state.courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Btn onClick={generate} disabled={!course}>
            <Sparkles className="h-4 w-4" />
            Generate draft
          </Btn>
          <span className="text-xs text-slate-500">
            Built only from this course&apos;s approved description, fee range and faculty records.
          </span>
        </div>

        {draftText && (
          <div className="mt-5 rounded-lg bg-slate-50 p-5 ring-1 ring-inset ring-slate-200/60">
            <label className="block text-sm font-medium text-slate-700" htmlFor="studio-draft">
              Draft (editable before saving)
            </label>
            <textarea
              id="studio-draft"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              rows={6}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Btn onClick={saveDraft}>
                <FileText className="h-4 w-4" />
                Save draft
              </Btn>
              <span className="text-xs text-slate-500">
                Broadcasts require approval before sending — nothing sends in this demo.
              </span>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader
          title="Saved drafts"
          subtitle="Approve a draft before it can be used — approval still does not send anything in this demo"
          right={<SampleTag />}
        />
        <ul className="divide-y divide-slate-100">
          {state.contentDrafts.map((d) => (
            <li key={d.id} className="px-5 py-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">{d.type}</span>
                <span className="text-xs text-slate-500">
                  {d.courseName} · {d.createdAt}
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                    d.status === 'Approved'
                      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                      : 'bg-amber-50 text-amber-700 ring-amber-200'
                  }`}
                >
                  {d.status}
                </span>
                {d.status !== 'Approved' && (
                  <Btn
                    variant="secondary"
                    className="ml-auto"
                    onClick={() => dispatch({ type: 'SET_CONTENT_DRAFT_STATUS', id: d.id, status: 'Approved' })}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Approve
                  </Btn>
                )}
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{d.text}</p>
            </li>
          ))}
          {state.contentDrafts.length === 0 && (
            <li className="px-5 py-10 text-center text-sm text-slate-500">
              No drafts saved yet — generate one above and save it.
            </li>
          )}
        </ul>
      </Card>
    </div>
  );
}
