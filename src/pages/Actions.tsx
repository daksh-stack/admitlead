/**
 * Actions page — route "/actions".
 *
 * Next-Best-Action Engine (SIMULATED): ranked recommendations derived
 * from the sample leads by src/lib/intelligence.ts. Every card shows the
 * signals / reason behind the recommendation. Frontend-only demo —
 * nothing is sent or dialled from here.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Ban, Clock, Sparkles, Target, TrendingUp, Zap } from 'lucide-react';
import { useStore } from '../lib/store';
import { allActions, formatINR, intelligenceProfile } from '../lib/intelligence';
import { counselorName } from '../data/sampleData';
import { Card, CategoryBadge, SampleTag, StagePill } from '../components/ui';

type RiskFilter = 'All' | 'High' | 'Medium' | 'Low';

const riskStyles: Record<string, string> = {
  High: 'bg-red-50 text-red-700 ring-red-200',
  Medium: 'bg-amber-50 text-amber-700 ring-amber-200',
  Low: 'bg-slate-100 text-slate-600 ring-slate-200',
};

function RiskBadge({ level }: { level: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${riskStyles[level] ?? riskStyles.Low}`}
    >
      {level} risk
    </span>
  );
}

export default function Actions() {
  const { state } = useStore();
  const [risk, setRisk] = useState<RiskFilter>('All');
  const [counselorId, setCounselorId] = useState<string>('All');

  const actions = useMemo(() => allActions(state.leads), [state.leads]);

  const filtered = actions.filter((a) => {
    const lead = state.leads.find((l) => l.id === a.leadId);
    if (!lead) return false;
    if (risk !== 'All' && a.riskLevel !== risk) return false;
    if (counselorId !== 'All' && lead.counselorId !== counselorId) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Next-Best-Action Engine</h1>
        <p className="mt-1 text-sm text-slate-500">
          Simulated decision layer — every recommendation shows the signals behind it. <SampleTag />
        </p>
      </div>

      <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        <Sparkles className="mr-1.5 inline h-4 w-4 align-[-2px]" />
        Recommendations are ranked by expected value and urgency from sample lead signals. Counselors
        decide what to act on — this demo does not call, message or enrol anyone automatically.
      </p>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          {(['All', 'High', 'Medium', 'Low'] as RiskFilter[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRisk(r)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                risk === r
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'
              }`}
            >
              {r === 'All' ? 'All risk' : `${r} risk`}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-600">
          Counselor
          <select
            value={counselorId}
            onChange={(e) => setCounselorId(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          >
            <option value="All">All counselors</option>
            {state.counselors
              .filter((c) => c.role !== 'Owner')
              .map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
          </select>
        </label>
        <span className="text-xs text-slate-500">
          {filtered.length} recommendation{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Ranked actions */}
      <div className="space-y-3">
        {filtered.map((a, idx) => {
          const lead = state.leads.find((l) => l.id === a.leadId);
          if (!lead) return null;
          const profile = intelligenceProfile(lead);
          const optedOut = lead.optedOut || lead.consent === 'Opted out';
          return (
            <Card key={a.leadId} className="p-5">
              <div className="flex flex-wrap items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={`/leads/${lead.id}`}
                      className="text-sm font-bold text-slate-900 hover:text-emerald-700 hover:underline"
                    >
                      {lead.name}
                    </Link>
                    <CategoryBadge category={lead.category} score={lead.score} />
                    <StagePill stage={lead.stage} />
                    <RiskBadge level={a.riskLevel} />
                    {optedOut && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                        <Ban className="h-3 w-3" /> Do not contact
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {lead.course} · {lead.location} · Counselor: {counselorName(lead.counselorId)}
                  </p>

                  <p className="mt-3 flex items-start gap-2 text-sm font-bold text-slate-900">
                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {optedOut ? 'Do not contact — lead has opted out' : a.action}
                  </p>
                  <p className="mt-1.5 text-sm text-slate-600">{a.reason}</p>

                  <div className="mt-3 grid gap-2 text-xs text-slate-600 sm:grid-cols-2 lg:grid-cols-4">
                    <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      Best time: <strong className="text-slate-800">{a.bestTime}</strong>
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                      <Target className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      Pitch: <strong className="text-slate-800">{a.pitchAngle}</strong>
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2">
                      <TrendingUp className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      Conversion: <strong className="text-slate-800">{profile.conversionProbability}%</strong>
                    </span>
                    <span className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-2">
                      Expected value: <strong className="text-emerald-700">{formatINR(a.expectedValueINR)}</strong>
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-slate-500">
                    <span className="font-medium text-slate-600">Signals: </span>
                    Intent: {profile.signals.intent} · Urgency: {profile.signals.urgency} · Budget:{' '}
                    {profile.signals.budgetSignal} · Engagement: {profile.signals.engagementScore}
                    /100 · Last active: {profile.signals.lastActivityHours}h ago
                    {profile.signals.objections.length > 0 &&
                      ` · Objections: ${profile.signals.objections.join(', ')}`}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
        {filtered.length === 0 && (
          <Card className="p-6">
            <p className="text-sm text-slate-500">
              No recommendations match these filters in the sample data.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
