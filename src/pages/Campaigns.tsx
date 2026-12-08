/**
 * Campaigns page — route "/campaigns".
 *
 * Autonomous Campaign Agent (DEMO): turns a plain-language brief into a
 * structured DRAFT campaign plan, generated deterministically in the
 * browser from the prompt + sample courses / demo slots. Nothing is
 * published, no ad is created and no broadcast is sent — a human must
 * approve the draft first. Existing campaigns below are SAMPLE data.
 */
import { useMemo, useState } from 'react';
import { AlertTriangle, CalendarCheck, Megaphone, Sparkles, Target, Users } from 'lucide-react';
import { useStore } from '../lib/store';
import { campaigns } from '../data/sampleData';
import { formatINR } from '../lib/intelligence';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';

const SAMPLE_PROMPT =
  'Create a NEET dropper admission campaign for Indore students, targeting parents of Class 12 students, with a ₹2,000 early-bird discount and demo classes this weekend.';

const COUNSELOR_ROTATION = ['Priya Sharma', 'Rahul Verma', 'Ananya Patel'];

interface CampaignPlan {
  audience: string[];
  adCreatives: string[];
  whatsappFlow: string[];
  qualificationQuestions: string[];
  followUpSequence: string[];
  counselorAssignment: string[];
  targets: string[];
}

export default function Campaigns() {
  const { state } = useStore();
  const [prompt, setPrompt] = useState(SAMPLE_PROMPT);
  const [budget, setBudget] = useState('10000');
  const [plan, setPlan] = useState<CampaignPlan | null>(null);

  const budgetINR = Number(budget.replace(/[^0-9]/g, '')) || 0;

  const relevantSlots = useMemo(() => {
    const lower = prompt.toLowerCase();
    const course = state.courses.find(
      (c) =>
        lower.includes(c.name.toLowerCase()) ||
        (lower.includes('dropper') && c.id === 'dropper') ||
        (lower.includes('neet') && c.id === 'neet') ||
        (lower.includes('jee') && c.id === 'jee'),
    );
    const slots = course
      ? state.demoSlots.filter((s) => s.courseId === course.id)
      : state.demoSlots;
    return { course, slots: slots.slice(0, 4) };
  }, [prompt, state.courses, state.demoSlots]);

  const generatePlan = () => {
    const { course, slots } = relevantSlots;
    const courseName = course?.name ?? 'NEET UG';
    const feeLine = course ? `Fee range (approved knowledge base): ${course.feeRange}.` : '';
    const slotLines =
      slots.length > 0
        ? slots.map(
            (s) => `${s.date} · ${s.time} · ${s.mode} (${s.booked}/${s.capacity} booked)`,
          )
        : ['No open demo slots in sample data — add slots before launch.'];

    setPlan({
      audience: [
        `Parents of Class 12 / dropper students in Indore interested in ${courseName} — as described in your brief.`,
        'Lookalike of past enquiries from Vijay Nagar, Palasia and Scheme 54 (sample areas).',
        'Exclude: opted-out contacts and existing enrolled students.',
        `Daily budget cap from your limit: ${formatINR(budgetINR)} total campaign budget entered above.`,
      ],
      adCreatives: [
        `Headline draft: "${courseName} admissions open in Indore — book a free demo class this weekend."`,
        `Creative draft: classroom photo + batch start date from the approved knowledge base. ${feeLine}`,
        'Creative draft (Hindi mix): "Class 12 ke baad ek saal ka focused plan — Dropper batch demo class, bilkul free."',
      ],
      whatsappFlow: [
        'Parent taps the ad → WhatsApp chat opens with the campaign source tagged.',
        'AI greets, confirms course and class (Class 12 / Dropper), and asks the qualification questions below.',
        'Qualified parents are offered the demo slots listed below; booking confirmation + reminders follow the existing demo flow.',
        'Fee, discount or scholarship questions are escalated to the assigned counselor — the AI does not confirm a discount.',
      ],
      qualificationQuestions: [
        'Is your child in Class 11, Class 12, or a dropper?',
        `Which exam and target year — ${courseName}?`,
        'Preferred timing — Morning 7–10 AM or Evening 4–7 PM?',
        'Would you like to book a free demo class this weekend?',
      ],
      followUpSequence: [
        'Day 1: Gentle reminder with batch details if there is no reply.',
        'Day 3: Demo-class invitation with the remaining weekend slots.',
        'Day 7: Final reminder — after this, automation stops for this campaign.',
        'Demo no-show: same-day reschedule offer, then next-day reminder (existing no-show sequence).',
      ],
      counselorAssignment: slotLines.map(
        (_, i) => `Demo slot ${i + 1} enquiries → ${COUNSELOR_ROTATION[i % COUNSELOR_ROTATION.length]} (round-robin)`,
      ),
      targets: [
        `Budget limit: ${formatINR(budgetINR)} — the plan stops for review when this cap is reached.`,
        'Target: qualified enquiries and demo bookings only — no enrollment number is promised or guaranteed.',
        'Review checkpoint: counselor reviews every fee / discount conversation before any offer is made.',
      ],
    });
    void slotLines;
  };

  const bestRoi = campaigns.length
    ? campaigns.reduce((best, c) => (c.roi > best.roi ? c : best), campaigns[0])
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Autonomous Campaign Agent</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Describe a campaign in plain language — the agent drafts the full plan for human approval.{' '}
          <SampleTag>Demo — simulated</SampleTag>
        </p>
      </div>

      <Card className="p-5">
        <label className="block text-sm font-semibold text-slate-900" htmlFor="campaign-prompt">
          Campaign brief
        </label>
        <textarea
          id="campaign-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="mt-2 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm leading-relaxed text-slate-800 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
        />
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <label className="block text-[13px] font-medium text-slate-600">
            Budget limit (₹)
            <input
              type="number"
              min={0}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-1 block h-10 w-40 rounded-lg border border-slate-200 px-3 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
            />
          </label>
          <Btn onClick={generatePlan} disabled={!prompt.trim()}>
            <Sparkles className="h-4 w-4" />
            Generate campaign plan
          </Btn>
          <span className="text-xs text-slate-500">Draft only — generated locally from sample data.</span>
        </div>
      </Card>

      {plan && (
        <div className="space-y-4">
          <div className="rounded-lg border border-red-200/70 bg-red-50 px-4 py-2.5 text-[13px] leading-relaxed text-red-800">
            <AlertTriangle className="mr-1.5 inline h-4 w-4 align-[-2px]" />
            <strong>DRAFT — human approval required</strong> before publishing ads, sending broadcasts
            or offering the ₹2,000 early-bird discount. No fabricated results or guarantees.
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card>
              <CardHeader title="Audience" subtitle="Who this campaign targets" right={<SampleTag />} />
              <ul className="list-disc space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.audience.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader title="Ad creative suggestions" subtitle="Draft copy — no results claimed" right={<SampleTag />} />
              <ul className="list-disc space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.adCreatives.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader title="WhatsApp flow" subtitle="What happens after the ad tap" right={<SampleTag />} />
              <ol className="list-decimal space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.whatsappFlow.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </Card>
            <Card>
              <CardHeader title="Qualification questions" subtitle="Asked by the AI before a demo offer" right={<SampleTag />} />
              <ol className="list-decimal space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.qualificationQuestions.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </Card>
          </div>

          <Card>
            <CardHeader
              title="Demo slots"
              subtitle="Open slots from the sample demo calendar"
              right={<SampleTag />}
            />
            <ul className="divide-y divide-slate-100">
              {relevantSlots.slots.map((s) => {
                const course = state.courses.find((c) => c.id === s.courseId);
                return (
                  <li key={s.id} className="flex flex-wrap items-center gap-2 px-5 py-3 text-sm text-slate-700">
                    <CalendarCheck className="h-4 w-4 text-emerald-600" />
                    <span className="font-medium text-slate-900">{course?.name ?? s.courseId}</span>
                    <span>
                      {s.date} · {s.time} · {s.mode}
                    </span>
                    <span className="text-xs text-slate-500">
                      {s.booked}/{s.capacity} booked
                    </span>
                  </li>
                );
              })}
              {relevantSlots.slots.length === 0 && (
                <li className="px-5 py-4 text-sm text-slate-500">No open demo slots in sample data.</li>
              )}
            </ul>
          </Card>

          <div className="grid gap-5 lg:grid-cols-3">
            <Card>
              <CardHeader title="Follow-up sequence" />
              <ul className="list-disc space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.followUpSequence.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader title="Counselor assignment" />
              <ul className="list-disc space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.counselorAssignment.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
            <Card>
              <CardHeader title="Targets" />
              <ul className="list-disc space-y-1.5 px-5 py-4 pl-9 text-sm text-slate-700">
                {plan.targets.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      )}

      <Card>
        <CardHeader
          title="Existing campaigns"
          subtitle="Sample campaign performance — best ROI highlighted"
          right={<SampleTag />}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <Megaphone className="h-3.5 w-3.5" /> Campaign
                  </span>
                </th>
                <th className="px-5 py-3 font-medium">Goal</th>
                <th className="px-5 py-3 text-right font-medium">Leads</th>
                <th className="px-5 py-3 text-right font-medium">Enrolled</th>
                <th className="px-5 py-3 text-right font-medium">Spend</th>
                <th className="px-5 py-3 text-right font-medium">ROI</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => {
                const isBest = bestRoi?.id === c.id;
                return (
                  <tr
                    key={c.id}
                    className={`border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0 ${isBest ? 'bg-emerald-50/60' : ''}`}
                  >
                    <td className="px-5 py-3.5 font-medium text-slate-800">
                      {c.name}
                      {isBest && (
                        <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[11px] font-semibold text-white">
                          <Target className="h-3 w-3" /> Best ROI
                        </span>
                      )}
                      <span className="mt-0.5 flex items-center gap-1 text-xs font-normal text-slate-500">
                        <Users className="h-3 w-3" /> {c.audience}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{c.goal}</td>
                    <td className="px-5 py-3.5 text-right text-slate-600">{c.leads}</td>
                    <td className="px-5 py-3.5 text-right text-slate-600">{c.enrolled}</td>
                    <td className="px-5 py-3.5 text-right text-slate-600">{formatINR(c.spendINR)}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-slate-800">{c.roi}x</td>
                    <td className="px-5 py-3.5 text-slate-600">{c.status}</td>
                  </tr>
                );
              })}
              {campaigns.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    No sample campaigns available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
