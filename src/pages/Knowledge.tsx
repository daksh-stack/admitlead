/**
 * Knowledge base page — route "/knowledge".
 *
 * The approved knowledge base (PRD §8.3): courses, batches, faculty, FAQs
 * and fees. The simulated AI in the Inbox answers only from published
 * entries here — edit an answer or fee range and the AI uses the updated
 * value. All edits go through the store and persist to localStorage.
 */
import { useState } from 'react';
import { BookOpen, GraduationCap, HelpCircle, IndianRupee, Pencil } from 'lucide-react';
import { useStore } from '../lib/store';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';
import type { Course } from '../types';

type Tab = 'courses' | 'batches' | 'faculty' | 'faqs' | 'fees';

const TABS: { id: Tab; label: string }[] = [
  { id: 'courses', label: 'Courses' },
  { id: 'batches', label: 'Batches' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'fees', label: 'Fees' },
];

function FeeEditor({ course }: { course: Course }) {
  const { dispatch } = useStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(course.feeRange);

  if (!editing) {
    return (
      <span className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-800">{course.feeRange}</span>
        <button
          type="button"
          onClick={() => {
            setValue(course.feeRange);
            setEditing(true);
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
        >
          <Pencil className="h-3 w-3" />
          Edit fee range
        </button>
      </span>
    );
  }

  return (
    <span className="flex flex-wrap items-center gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-9 w-56 rounded-lg border border-slate-200 px-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
        aria-label="Fee range"
      />
      <Btn
        onClick={() => {
          dispatch({ type: 'UPDATE_COURSE', courseId: course.id, patch: { feeRange: value } });
          setEditing(false);
        }}
      >
        Save
      </Btn>
      <Btn variant="ghost" onClick={() => setEditing(false)}>
        Cancel
      </Btn>
    </span>
  );
}

function FaqEditor({ faqId, answer }: { faqId: string; answer: string }) {
  const { dispatch } = useStore();
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(answer);

  if (!editing) {
    return (
      <div>
        <p className="text-sm text-slate-600">{answer}</p>
        <button
          type="button"
          onClick={() => {
            setValue(answer);
            setEditing(true);
          }}
          className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:text-emerald-800"
        >
          <Pencil className="h-3 w-3" />
          Edit answer
        </button>
      </div>
    );
  }

  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={4}
        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
        aria-label="FAQ answer"
      />
      <div className="mt-2 flex gap-2">
        <Btn
          onClick={() => {
            dispatch({ type: 'UPDATE_FAQ', faqId, patch: { answer: value } });
            setEditing(false);
          }}
        >
          Save
        </Btn>
        <Btn variant="ghost" onClick={() => setEditing(false)}>
          Cancel
        </Btn>
      </div>
    </div>
  );
}

export default function Knowledge() {
  const { state, dispatch } = useStore();
  const [tab, setTab] = useState<Tab>('courses');

  const courseName = (courseId: string) =>
    state.courses.find((c) => c.id === courseId)?.name ?? 'Unknown course';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Knowledge base</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          The approved facts the AI is allowed to quote. <SampleTag />
        </p>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-[13px] leading-relaxed text-slate-600">
        AI answers only from published entries. Edit an answer or fee range here and the simulated
        AI in the Inbox will use the updated value.
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
              tab === t.id ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'courses' && (
        <div className="grid gap-5 md:grid-cols-2">
          {state.courses.map((course) => (
            <Card key={course.id} className="transition-all hover:shadow-md">
              <CardHeader
                title={course.name}
                subtitle={`${course.exam} · ${course.duration} · ${course.mode}`}
                right={
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                      course.published
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                        : 'bg-slate-100 text-slate-500 ring-slate-200'
                    }`}
                  >
                    {course.published ? 'Published' : 'Unpublished'}
                  </span>
                }
              />
              <div className="space-y-3 px-5 py-5">
                <p className="text-sm text-slate-600">{course.description}</p>
                <FeeEditor course={course} />
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={course.published}
                    onChange={() =>
                      dispatch({
                        type: 'UPDATE_COURSE',
                        courseId: course.id,
                        patch: { published: !course.published },
                      })
                    }
                    className="h-4 w-4 accent-emerald-600"
                  />
                  Published — AI may quote this course
                </label>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'batches' && (
        <Card>
          <CardHeader title="Batches" subtitle="Upcoming batches with seat availability" />
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3 font-medium">Batch</th>
                  <th className="px-5 py-3 font-medium">Course</th>
                  <th className="px-5 py-3 font-medium">Start date</th>
                  <th className="px-5 py-3 font-medium">Timing</th>
                  <th className="px-5 py-3 font-medium">Mode</th>
                  <th className="px-5 py-3 font-medium">Seats</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {state.batches.map((batch) => (
                  <tr key={batch.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                    <td className="px-5 py-3.5 font-medium text-slate-800">{batch.name}</td>
                    <td className="px-5 py-3.5 text-slate-600">{courseName(batch.courseId)}</td>
                    <td className="px-5 py-3.5 text-slate-600">{batch.startDate}</td>
                    <td className="px-5 py-3.5 text-slate-600">{batch.timing}</td>
                    <td className="px-5 py-3.5 text-slate-600">{batch.mode}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-emerald-500"
                            style={{ width: `${Math.round((batch.seatsFilled / batch.seatsTotal) * 100)}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-600">
                          {batch.seatsFilled}/{batch.seatsTotal}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                          batch.status === 'Full'
                            ? 'bg-red-50 text-red-700 ring-red-200'
                            : batch.status === 'Filling fast'
                              ? 'bg-amber-50 text-amber-700 ring-amber-200'
                              : 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                        }`}
                      >
                        {batch.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === 'faculty' && (
        <div className="grid gap-5 md:grid-cols-2">
          {state.faculty.map((member) => (
            <Card key={member.id} className="transition-all hover:shadow-md">
              <CardHeader
                title={member.name}
                subtitle={`${member.subject} · ${member.qualification}`}
                right={
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    <GraduationCap className="h-3 w-3" />
                    {member.experienceYears} yrs experience
                  </span>
                }
              />
              <div className="px-5 py-5">
                <p className="text-sm text-slate-600">{member.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'faqs' && (
        <Card className="overflow-hidden">
          <div className="divide-y divide-slate-100">
          {state.faqs.map((faq) => (
            <div key={faq.id}>
              <div className="px-5 py-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="flex items-start gap-2 text-sm font-semibold text-slate-900">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {faq.question}
                  </h3>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                    {faq.language}
                  </span>
                </div>
                <div className="mt-3">
                  <FaqEditor faqId={faq.id} answer={faq.answer} />
                </div>
                <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={faq.published}
                    onChange={() =>
                      dispatch({
                        type: 'UPDATE_FAQ',
                        faqId: faq.id,
                        patch: { published: !faq.published },
                      })
                    }
                    className="h-4 w-4 accent-emerald-600"
                  />
                  Published — AI may quote this answer
                </label>
              </div>
            </div>
          ))}
          </div>
        </Card>
      )}

      {tab === 'fees' && (
        <Card>
          <CardHeader
            title="Fee ranges"
            subtitle="The AI quotes only these ranges — never a final or discounted fee"
            right={<IndianRupee className="h-4 w-4 text-emerald-600" />}
          />
          <div className="px-5 py-3">
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800 ring-1 ring-inset ring-amber-200">
              The AI quotes only this fee RANGE — it never invents a final or discounted fee.
              Exact fees, installments and scholarships are confirmed by a counselor.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="px-5 py-3 font-medium">Course</th>
                  <th className="px-5 py-3 font-medium">Fee range</th>
                  <th className="px-5 py-3 font-medium">Published</th>
                </tr>
              </thead>
              <tbody>
                {state.courses.map((course) => (
                  <tr key={course.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                    <td className="px-5 py-3.5">
                      <span className="flex items-center gap-2 font-medium text-slate-800">
                        <BookOpen className="h-4 w-4 text-slate-400" />
                        {course.name}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <FeeEditor course={course} />
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                          course.published
                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                            : 'bg-slate-100 text-slate-500 ring-slate-200'
                        }`}
                      >
                        {course.published ? 'Published' : 'Unpublished'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
