/**
 * Dashboard — owner view (route "/").
 *
 * Frontend-only demo: every number here is SAMPLE data from
 * src/data/sampleData.ts (dashboardKpis, funnel, leadsBySource,
 * coursePerformance, recentActivity). Live "priority actions" are derived
 * from the store's leads so stage moves on the Pipeline page are
 * reflected here immediately. Every KPI carries a <SampleTag />.
 */
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Flame,
  GraduationCap,
  Phone,
  Sparkles,
  Timer,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useStore } from '../lib/store';
import {
  campaigns,
  coursePerformance,
  dashboardKpis,
  funnel,
  leadsBySource,
  recentActivity,
} from '../data/sampleData';
import {
  allActions,
  feeOfferAdvice,
  formatINR,
  intelligenceProfile,
} from '../lib/intelligence';
import { BarRow, Card, CardHeader, CategoryBadge, SampleTag } from '../components/ui';

const GROWTH_LOOP = [
  'Attract',
  'Qualify',
  'Nurture',
  'Book',
  'Convert',
  'Onboard',
  'Retain',
  'Upsell',
  'Refer',
];

/** Campaign rows in sampleData carry a name + ROI multiple. */
type CampaignRow = { name: string; roi: number };

type PreparedAction = {
  id: string;
  title: string;
  detail: string;
  status: 'pending' | 'approved' | 'removed';
};

/** One KPI tile: big sample number + label + icon. */
function KpiCard({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: string;
  sub: string;
  icon: ReactNode;
}) {
  return (
    <Card className="p-6 transition-all hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] font-medium text-slate-500">{label}</p>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          {icon}
        </span>
      </div>
      <p className="mt-2 text-[28px] font-semibold leading-none tracking-tight text-slate-900">{value}</p>
      <div className="mt-3 flex items-center gap-2">
        <SampleTag />
        <span className="text-[13px] text-slate-500">{sub}</span>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { state } = useStore();
  const [showExecute, setShowExecute] = useState(false);
  const [prepared, setPrepared] = useState<PreparedAction[]>([]);

  // ---- God Mode: today's revenue opportunity (all computed, all sample) ----
  const eligibleLeads = state.leads.filter((l) => !l.optedOut && l.stage !== 'Enrolled');
  const actions = allActions(eligibleLeads);
  const revenueOpportunity = actions.reduce((sum, a) => sum + a.expectedValueINR, 0);

  const hotToday = eligibleLeads.filter((l) => l.category === 'Hot');
  const demoAttendeesPending = state.leads.filter(
    (l) => l.stage === 'Demo attended' && !l.optedOut,
  );
  const priceSensitive = eligibleLeads.filter((l) => {
    const objections = intelligenceProfile(l).signals.objections.join(' ').toLowerCase();
    const advice = feeOfferAdvice(l);
    return (
      /fee|fees|installment|price|cost|discount|expensive/.test(objections) ||
      /installment/i.test(advice.recommendation)
    );
  });
  const highRisk = eligibleLeads
    .map((l) => ({ lead: l, profile: intelligenceProfile(l) }))
    .filter((x) => x.profile.riskLevel === 'High');

  const campaignRows = (campaigns ?? []) as unknown as CampaignRow[];
  const bestCampaign = campaignRows.length
    ? campaignRows.reduce((a, b) => (b.roi > a.roi ? b : a))
    : null;
  const worstCampaign = campaignRows.length
    ? campaignRows.reduce((a, b) => (b.roi < a.roi ? b : a))
    : null;

  // Counselor with the most assigned non-enrolled leads — overdue follow-ups proxy.
  const overdueByCounselor = state.counselors
    .map((c) => ({
      name: c.name,
      count: state.leads.filter((l) => l.counselorId === c.id && l.stage !== 'Enrolled').length,
    }))
    .sort((a, b) => b.count - a.count);
  const busiestCounselor = overdueByCounselor[0];

  const openExecuteModal = () => {
    const fromActions: PreparedAction[] = actions.slice(0, 6).map((a) => {
      const leadName = state.leads.find((l) => l.id === a.leadId)?.name ?? a.leadId;
      return {
        id: `act-${a.leadId}`,
        title: `${a.action} — ${leadName}`,
        detail: `${a.reason} · Best time: ${a.bestTime} · Expected value ${formatINR(a.expectedValueINR)} (sample)`,
        status: 'pending',
      };
    });
    const systemItems: PreparedAction[] = [
      {
        id: 'sys-demo-reminders',
        title: 'Send demo reminders (24h + 2h) to booked leads',
        detail: 'Prepared from the Follow-ups demo-reminder sequence — sample, nothing is sent.',
        status: 'pending',
      },
      {
        id: 'sys-sequence-enrol',
        title: 'Enrol silent leads into the re-engagement follow-up sequence',
        detail: 'Prepared from the Follow-ups sequences — sample, nothing is sent.',
        status: 'pending',
      },
    ];
    setPrepared([...fromActions, ...systemItems]);
    setShowExecute(true);
  };

  const setPreparedStatus = (id: string, status: PreparedAction['status']) =>
    setPrepared((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));

  // Hot leads (any stage) — the "call first" strip at the top.
  const hotLeads = state.leads.filter((l) => l.category === 'Hot');

  // Priority actions: highest-scored open leads, excluding terminal stages.
  const priorityLeads = [...state.leads]
    .filter((l) => !['Enrolled', 'Lost', 'Invalid'].includes(l.stage))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  const counselorName = (id: string) =>
    state.counselors.find((c) => c.id === id)?.name ?? 'Unassigned';

  const maxFunnel = Math.max(...funnel.map((f) => f.count));
  const maxSource = Math.max(...leadsBySource.map((s) => s.count));

  const todayLabel = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="space-y-8">
      {/* Slim header row: title + date + primary action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
          <p className="mt-1 text-[13px] text-slate-500">
            The AI Chief Admissions Officer for Apex NEET Academy — all figures are sample data.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-[13px] text-slate-500 sm:block">{todayLabel}</span>
          <button
            type="button"
            onClick={openExecuteModal}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
          >
            <Zap size={18} /> Execute recommendations
          </button>
        </div>
      </div>

      {/* Growth loop — slim horizontal stepper */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 px-1">
        {GROWTH_LOOP.map((step, i) => (
          <span key={step} className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[13px] font-medium text-slate-600">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              {step}
            </span>
            {i < GROWTH_LOOP.length - 1 && <ArrowRight size={13} className="text-slate-300" />}
          </span>
        ))}
        <span className="ml-2">
          <SampleTag />
        </span>
      </div>

      {/* God Mode — today's revenue opportunity */}
      <Card className="transition-all hover:shadow-md">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Zap size={18} />
              </span>
              God Mode — Today&apos;s revenue opportunity
            </h2>
            <p className="mt-1 text-[13px] text-slate-500">
              Computed live from the sample leads by the intelligence layer (simulated).
            </p>
          </div>
          <SampleTag />
        </div>
        <div className="px-6 py-6">
          <p className="text-3xl font-semibold tracking-tight text-slate-900">
            {formatINR(revenueOpportunity)}{' '}
            <span className="text-sm font-medium text-slate-400">(sample)</span>
          </p>
          <p className="mt-1 text-[13px] text-slate-500">
            Total expected value of the next-best actions for every open, non-opted-out lead.
          </p>
          <ul className="mt-6 grid gap-x-8 gap-y-4 text-sm text-slate-700 lg:grid-cols-2">
            <li className="flex gap-2">
              <Flame size={15} className="mt-0.5 shrink-0 text-red-500" />
              <span>
                <strong>{hotToday.length} Hot leads</strong> need counselor calls today.
              </span>
            </li>
            <li className="flex gap-2">
              <GraduationCap size={15} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>
                <strong>{demoAttendeesPending.length} demo attendees</strong> have not yet entered
                fee discussion — follow up before they cool off.
              </span>
            </li>
            <li className="flex gap-2">
              <TrendingUp size={15} className="mt-0.5 shrink-0 text-emerald-600" />
              <span>
                <strong>{priceSensitive.length} price-sensitive leads</strong> should receive
                installment options (owner approval required before anything is sent).
              </span>
            </li>
            <li className="flex gap-2">
              <Timer size={15} className="mt-0.5 shrink-0 text-amber-500" />
              <span>
                <strong>{highRisk.length} leads at high risk</strong> of going cold in the next
                48h
                {highRisk.length > 0 && (
                  <>
                    {' '}
                    — top: {highRisk.slice(0, 3).map((x) => x.lead.name).join(', ')}
                    {highRisk.length > 3 ? '…' : ''}
                  </>
                )}
                .
              </span>
            </li>
            {bestCampaign && worstCampaign && (
              <li className="flex gap-2">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-emerald-600" />
                <span>
                  Best campaign: <strong>{bestCampaign.name}</strong> (ROI {bestCampaign.roi}×,
                  sample) · Worst: <strong>{worstCampaign.name}</strong> (ROI {worstCampaign.roi}×,
                  sample) — shift budget accordingly.
                </span>
              </li>
            )}
            {busiestCounselor && busiestCounselor.count > 0 && (
              <li className="flex gap-2">
                <Users size={15} className="mt-0.5 shrink-0 text-slate-400" />
                <span>
                  Overdue follow-ups proxy (sample): <strong>{busiestCounselor.name}</strong> holds
                  the most open leads — {busiestCounselor.count} assigned and not yet enrolled.
                </span>
              </li>
            )}
          </ul>
        </div>
      </Card>

      {/* Execute recommendations modal */}
      {showExecute && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowExecute(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl nice-scroll"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Prepared actions — owner approval
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Review each recommendation. Approving only queues it in this demo. <SampleTag />
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowExecute(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close"
              >
                <X size={17} />
              </button>
            </div>
            <ul className="divide-y divide-slate-100">
              {prepared
                .filter((p) => p.status !== 'removed')
                .map((p) => (
                  <li key={p.id} className="px-6 py-3.5">
                    <p className="text-sm font-medium text-slate-800">{p.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{p.detail}</p>
                    {p.status === 'approved' ? (
                      <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                        <Check size={12} /> Queued (demo — nothing is sent)
                      </p>
                    ) : (
                      <div className="mt-2 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setPreparedStatus(p.id, 'approved')}
                          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreparedStatus(p.id, 'removed')}
                          className="rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              {prepared.every((p) => p.status === 'removed') && (
                <li className="px-5 py-6 text-sm text-slate-500">
                  All prepared actions were removed. Close this dialog to return to the dashboard.
                </li>
              )}
            </ul>
            <p className="border-t border-slate-100 px-5 py-3 text-xs font-medium text-slate-500">
              Nothing is published or messaged without owner approval.
            </p>
          </div>
        </div>
      )}

      {/* Hot-leads strip */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600">
          <Flame size={18} />
        </span>
        <p className="text-sm text-slate-800">
          <span className="font-bold text-red-700">{hotLeads.length} Hot leads</span> need a call
          today — highest score first in the priority list below.
        </p>
        <SampleTag />
        <Link
          to="/pipeline"
          className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800"
        >
          Open pipeline <ArrowRight size={15} />
        </Link>
      </div>

      {/* KPI cards — the 4 headline numbers */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="Total enquiries"
          value={String(dashboardKpis.totalEnquiries)}
          sub="This period"
          icon={<Users size={18} />}
        />
        <KpiCard
          label="Demos booked"
          value={String(dashboardKpis.demosBooked)}
          sub="Via WhatsApp AI"
          icon={<CalendarCheck size={18} />}
        />
        <KpiCard
          label="Enrollments"
          value={String(dashboardKpis.enrollments)}
          sub="From AI-handled leads"
          icon={<TrendingUp size={18} />}
        />
        <KpiCard
          label="Enquiry → enrollment"
          value={`${dashboardKpis.conversionPct}%`}
          sub="Conversion rate"
          icon={<TrendingUp size={18} />}
        />
      </div>

      {/* Secondary stats — one compact strip */}
      <Card className="px-6 py-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-slate-900">
              {dashboardKpis.firstResponseSeconds}s
            </span>
            <span className="text-[13px] text-slate-500">First-response time · AI replies instantly</span>
          </span>
          <span className="hidden h-8 w-px bg-slate-100 sm:block" />
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-slate-900">
              {dashboardKpis.demoAttendancePct}%
            </span>
            <span className="text-[13px] text-slate-500">Demo attendance · of demos booked</span>
          </span>
          <span className="hidden h-8 w-px bg-slate-100 sm:block" />
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-slate-900">
              {dashboardKpis.counselorHoursSaved}h
            </span>
            <span className="text-[13px] text-slate-500">Counselor hours saved · by AI handling chats</span>
          </span>
          <span className="hidden h-8 w-px bg-slate-100 sm:block" />
          <span className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-slate-900">
              {dashboardKpis.aiHandledPct}%
            </span>
            <span className="text-[13px] text-slate-500">
              AI-handled chats · {dashboardKpis.humanHandoffPct}% handed to humans
            </span>
          </span>
          <span className="ml-auto">
            <SampleTag />
          </span>
        </div>
      </Card>

      {/* Funnel + leads by source */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="transition-all hover:shadow-md">
          <CardHeader
            title="Admission funnel"
            subtitle="Enquiry → enrollment"
            right={<SampleTag />}
          />
          <div className="space-y-3.5 px-6 py-5">
            {funnel.map((step) => (
              <BarRow
                key={step.stage}
                label={step.stage}
                value={step.count}
                max={maxFunnel}
              />
            ))}
          </div>
        </Card>
        <Card className="transition-all hover:shadow-md">
          <CardHeader
            title="Leads by source"
            subtitle="Where enquiries come from"
            right={<SampleTag />}
          />
          <div className="space-y-3.5 px-6 py-5">
            {leadsBySource.map((s) => (
              <BarRow
                key={s.source}
                label={s.source}
                value={s.count}
                max={maxSource}
                suffix={`· ${s.enrolled} enrolled`}
              />
            ))}
          </div>
        </Card>
      </div>

      {/* Priority actions + recent activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Today's priority actions"
            subtitle="Top 6 open leads by score — call the Hot ones first"
            right={<SampleTag />}
          />
          <ul className="divide-y divide-slate-100">
            {priorityLeads.map((lead) => (
              <li key={lead.id}>
                <Link
                  to={`/leads/${lead.id}`}
                  className="flex items-start gap-3 px-6 py-3.5 transition hover:bg-slate-50"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Phone size={15} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">{lead.name}</span>
                      <CategoryBadge category={lead.category} score={lead.score} />
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {lead.nextAction}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-slate-400">
                      {lead.course} · {counselorName(lead.counselorId)}
                    </span>
                  </span>
                  <ArrowRight size={15} className="mt-1 shrink-0 text-slate-300" />
                </Link>
              </li>
            ))}
            {priorityLeads.length === 0 && (
              <li className="px-5 py-6 text-sm text-slate-500">
                No open leads right now — every lead is Enrolled, Lost or Invalid.
              </li>
            )}
          </ul>
        </Card>
        <Card>
          <CardHeader
            title="Recent activity"
            subtitle="Latest AI and counselor events"
            right={<SampleTag />}
          />
          <ul className="divide-y divide-slate-100">
            {recentActivity.slice(0, 6).map((a) => (
              <li key={a.id} className="flex items-start gap-3 px-6 py-3.5">
                <span className="w-16 shrink-0 pt-0.5 text-[11px] font-medium text-slate-400">
                  {a.time}
                </span>
                <span className="text-sm text-slate-700">{a.text}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Course-wise performance */}
      <Card>
        <CardHeader
          title="Course-wise performance"
          subtitle="Enquiries, demos and enrollments per course"
          right={<SampleTag />}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-left text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-6 py-3.5 font-medium">Course</th>
                <th className="px-6 py-3.5 text-right font-medium">Enquiries</th>
                <th className="px-6 py-3.5 text-right font-medium">Demos</th>
                <th className="px-6 py-3.5 text-right font-medium">Enrolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coursePerformance.map((row) => (
                <tr key={row.course} className="transition hover:bg-slate-50">
                  <td className="px-6 py-3.5 font-medium text-slate-900">{row.course}</td>
                  <td className="px-6 py-3.5 text-right text-slate-700">{row.enquiries}</td>
                  <td className="px-6 py-3.5 text-right text-slate-700">{row.demos}</td>
                  <td className="px-6 py-3.5 text-right font-semibold text-emerald-700">
                    {row.enrolled}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
