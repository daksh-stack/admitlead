/**
 * Sequences page — route "/sequences".
 *
 * Lists the automated WhatsApp follow-up sequences (PRD §8.5). In this
 * frontend-only demo nothing is ever sent: Pause/Resume and Clone only
 * update local state via the store.
 */
import { Copy, MessageSquare, Pause, Play } from 'lucide-react';
import { useStore } from '../lib/store';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';

function dayLabel(dayOffset: number): string {
  if (dayOffset < 0) return `${-dayOffset} day${-dayOffset === 1 ? '' : 's'} before`;
  if (dayOffset === 0) return 'Same day';
  return `Day ${dayOffset}`;
}

export default function Sequences() {
  const { state, dispatch } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Follow-up sequences</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Automated WhatsApp follow-ups triggered by lead events. <SampleTag />
        </p>
      </div>

      <div className="rounded-lg border border-amber-200/70 bg-amber-50 px-4 py-2.5 text-[13px] leading-relaxed text-amber-800">
        Sequences send WhatsApp template messages automatically in the real product. In this demo
        nothing is sent — toggles and clones only update local state.
      </div>

      <Card className="overflow-hidden">
        <div className="divide-y divide-slate-100">
        {state.sequences.map((seq) => (
          <div key={seq.id}>
            <CardHeader
              title={seq.name}
              subtitle={`Trigger: ${seq.trigger}`}
              right={
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    <SampleTag>{seq.enrolledLeads} leads enrolled</SampleTag>
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                      seq.active
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                        : 'bg-slate-100 text-slate-500 ring-slate-200'
                    }`}
                  >
                    {seq.active ? 'Active' : 'Paused'}
                  </span>
                </div>
              }
            />
            <div className="px-5 py-4">
              <ol className="space-y-4">
                {seq.steps.map((step, i) => (
                  <li key={step.id} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-slate-700">{dayLabel(step.dayOffset)}</span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          <MessageSquare className="h-3 w-3" />
                          WhatsApp
                        </span>
                        <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-700">
                          {step.template}
                        </code>
                      </div>
                      <p className="mt-1 text-sm text-slate-600">{step.message}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <Btn
                  variant="secondary"
                  onClick={() => dispatch({ type: 'TOGGLE_SEQUENCE', sequenceId: seq.id })}
                >
                  {seq.active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {seq.active ? 'Pause' : 'Resume'}
                </Btn>
                <Btn
                  variant="secondary"
                  onClick={() => dispatch({ type: 'CLONE_SEQUENCE', sequenceId: seq.id })}
                >
                  <Copy className="h-4 w-4" />
                  Clone
                </Btn>
              </div>
            </div>
          </div>
        ))}
        </div>
      </Card>
    </div>
  );
}
