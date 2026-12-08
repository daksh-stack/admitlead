/**
 * Retention page — route "/retention".
 *
 * Student Success & Retention (SAMPLE): enrolled students with
 * attendance, test score and activity signals. Intervention buttons only
 * PREPARE actions locally in this demo — nothing is sent, no task system
 * is connected.
 */
import { useState } from 'react';
import { AlertTriangle, Award, Phone, Send, TrendingUp } from 'lucide-react';
import { enrolledStudents } from '../data/sampleData';
import { BarRow, Btn, Card, CardHeader, SampleTag } from '../components/ui';

interface PreparedAction {
  id: string;
  label: string;
  detail: string;
}

export default function Retention() {
  const [prepared, setPrepared] = useState<PreparedAction[]>([]);

  const addPrepared = (label: string, detail: string) => {
    setPrepared((prev) => [
      { id: `prep-${Date.now()}-${prev.length}`, label, detail },
      ...prev,
    ]);
  };

  const flagged = enrolledStudents.filter((s) => s.flags.length > 0);
  const milestones = enrolledStudents.filter((s) => s.milestone);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Student Success &amp; Retention</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Early-warning view for enrolled students — attendance, tests and activity. <SampleTag />
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
        <Card className="p-5">
          <p className="text-[13px] font-medium text-slate-500">Enrolled students (sample)</p>
          <p className="mt-1 text-[28px] font-semibold tracking-tight text-slate-900">{enrolledStudents.length}</p>
          <div className="mt-1.5">
            <SampleTag />
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-[13px] font-medium text-slate-500">Flagged for intervention</p>
          <p className="mt-1 text-[28px] font-semibold tracking-tight text-red-700">{flagged.length}</p>
          <div className="mt-1.5">
            <SampleTag />
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-[13px] font-medium text-slate-500">Milestones this period</p>
          <p className="mt-1 text-[28px] font-semibold tracking-tight text-emerald-700">{milestones.length}</p>
          <div className="mt-1.5">
            <SampleTag />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Enrolled students"
          subtitle="Attendance below 75% needs a mentor check-in"
          right={<SampleTag />}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Student</th>
                <th className="px-5 py-3 font-medium">Course</th>
                <th className="px-5 py-3 font-medium">Attendance</th>
                <th className="px-5 py-3 text-right font-medium">Last test</th>
                <th className="px-5 py-3 text-right font-medium">Last active</th>
                <th className="px-5 py-3 font-medium">Flags</th>
              </tr>
            </thead>
            <tbody>
              {enrolledStudents.map((s) => (
                <tr key={s.id} className="border-b border-slate-50 align-top last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{s.name}</td>
                  <td className="px-5 py-3.5 text-slate-600">{s.course}</td>
                  <td className="min-w-44 px-5 py-3.5">
                    <BarRow
                      label={`${s.attendancePct}%`}
                      value={s.attendancePct}
                      max={100}
                      color={s.attendancePct < 75 ? 'bg-red-500' : 'bg-emerald-500'}
                    />
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-slate-800">
                    {s.lastTestScore}
                  </td>
                  <td className="px-5 py-3.5 text-right text-slate-600">
                    {s.lastActiveDays === 0 ? 'Today' : `${s.lastActiveDays}d ago`}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="flex flex-wrap gap-1.5">
                      {s.flags.map((f) => (
                        <span
                          key={f}
                          className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-200"
                        >
                          <AlertTriangle className="h-3 w-3" />
                          {f}
                        </span>
                      ))}
                      {s.flags.length === 0 && <span className="text-xs text-slate-400">—</span>}
                    </span>
                  </td>
                </tr>
              ))}
              {enrolledStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-4 text-slate-500">
                    No sample enrolled students available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Intervention panel"
            subtitle="Flagged students — prepare a mentor call or a parent alert"
            right={<SampleTag />}
          />
          <ul className="divide-y divide-slate-100">
            {flagged.map((s) => (
              <li key={s.id} className="px-5 py-4">
                <p className="text-sm font-semibold text-slate-900">
                  {s.name} <span className="font-normal text-slate-500">· {s.course}</span>
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Flags: {s.flags.join(', ')} · Attendance {s.attendancePct}% · Last test{' '}
                  {s.lastTestScore}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Btn
                    variant="secondary"
                    onClick={() =>
                      addPrepared(
                        'Mentor call task',
                        `${s.name} (${s.course}) — attendance ${s.attendancePct}%, flags: ${s.flags.join(', ')}`,
                      )
                    }
                  >
                    <Phone className="h-4 w-4" />
                    Create mentor call task
                  </Btn>
                  <Btn
                    variant="secondary"
                    onClick={() =>
                      addPrepared(
                        'Parent alert draft',
                        `${s.name} (${s.course}) — draft alert about: ${s.flags.join(', ').toLowerCase()}`,
                      )
                    }
                  >
                    <Send className="h-4 w-4" />
                    Draft parent alert
                  </Btn>
                </div>
              </li>
            ))}
            {flagged.length === 0 && (
              <li className="px-5 py-10 text-center text-sm text-slate-500">No flagged students in the sample data.</li>
            )}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader
              title="Upsell & milestones"
              subtitle="Next-course suggestions and referral moments"
              right={<SampleTag />}
            />
            <ul className="divide-y divide-slate-100">
              {enrolledStudents
                .filter((s) => s.upsell || s.milestone)
                .map((s) => (
                  <li key={s.id} className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-900">
                      {s.name} <span className="font-normal text-slate-500">· {s.course}</span>
                    </p>
                    {s.upsell && (
                      <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
                        <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        Suggested next: {s.upsell}
                      </p>
                    )}
                    {s.milestone && (
                      <>
                        <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600">
                          <Award className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                          Milestone: {s.milestone}
                        </p>
                        <div className="mt-3">
                          <Btn
                            variant="secondary"
                            onClick={() =>
                              addPrepared(
                                'Testimonial / referral request',
                                `${s.name} (${s.course}) — milestone: ${s.milestone}`,
                              )
                            }
                          >
                            <Award className="h-4 w-4" />
                            Request testimonial / referral
                          </Btn>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              {enrolledStudents.filter((s) => s.upsell || s.milestone).length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-slate-500">
                  No upsell or milestone suggestions in the sample data.
                </li>
              )}
            </ul>
          </Card>

          <Card>
            <CardHeader
              title="Prepared actions"
              subtitle="Prepared (demo — nothing is sent)"
              right={<SampleTag>Demo only</SampleTag>}
            />
            <ul className="divide-y divide-slate-100">
              {prepared.map((p) => (
                <li key={p.id} className="px-5 py-3">
                  <p className="text-sm font-semibold text-slate-900">{p.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{p.detail}</p>
                  <p className="mt-1 text-[11px] font-medium text-amber-700">
                    Prepared (demo — nothing is sent)
                  </p>
                </li>
              ))}
              {prepared.length === 0 && (
                <li className="px-5 py-10 text-center text-sm text-slate-500">
                  Nothing prepared yet — use the intervention or milestone buttons.
                </li>
              )}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
