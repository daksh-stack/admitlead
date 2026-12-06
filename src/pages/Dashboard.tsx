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
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Flame,
  GraduationCap,
  Phone,
  Timer,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useStore } from '../lib/store';
import {
  coursePerformance,
  dashboardKpis,
  funnel,
  leadsBySource,
  recentActivity,
} from '../data/sampleData';
import { BarRow, Card, CardHeader, CategoryBadge, SampleTag } from '../components/ui';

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
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          {icon}
        </span>
      </div>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
      <div className="mt-1.5 flex items-center gap-2">
        <SampleTag />
        <span className="text-[11px] text-slate-500">{sub}</span>
      </div>
    </Card>
  );
}

export default function Dashboard() {
  const { state } = useStore();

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

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-0.5 text-sm text-slate-500">
          How AdmitAI is handling admissions for Apex NEET Academy — all figures are sample data.
        </p>
      </div>

      {/* Hot-leads strip */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-white">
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

      {/* KPI cards — values straight from dashboardKpis (sample) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="Total enquiries"
          value={String(dashboardKpis.totalEnquiries)}
          sub="This period"
          icon={<Users size={17} />}
        />
        <KpiCard
          label="First-response time"
          value={`${dashboardKpis.firstResponseSeconds}s`}
          sub="AI replies instantly"
          icon={<Timer size={17} />}
        />
        <KpiCard
          label="Demos booked"
          value={String(dashboardKpis.demosBooked)}
          sub="Via WhatsApp AI"
          icon={<CalendarCheck size={17} />}
        />
        <KpiCard
          label="Demo attendance"
          value={`${dashboardKpis.demoAttendancePct}%`}
          sub="Of demos booked"
          icon={<GraduationCap size={17} />}
        />
        <KpiCard
          label="Enrollments"
          value={String(dashboardKpis.enrollments)}
          sub="From AI-handled leads"
          icon={<TrendingUp size={17} />}
        />
        <KpiCard
          label="Enquiry → enrollment"
          value={`${dashboardKpis.conversionPct}%`}
          sub="Conversion rate"
          icon={<TrendingUp size={17} />}
        />
        <KpiCard
          label="Counselor hours saved"
          value={`${dashboardKpis.counselorHoursSaved}h`}
          sub="By AI handling chats"
          icon={<Bot size={17} />}
        />
        <KpiCard
          label="AI-handled chats"
          value={`${dashboardKpis.aiHandledPct}%`}
          sub={`${dashboardKpis.humanHandoffPct}% handed to humans`}
          icon={<Bot size={17} />}
        />
      </div>

      {/* Funnel + leads by source */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Admission funnel"
            subtitle="Enquiry → enrollment"
            right={<SampleTag />}
          />
          <div className="space-y-3 px-5 py-4">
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
        <Card>
          <CardHeader
            title="Leads by source"
            subtitle="Where enquiries come from"
            right={<SampleTag />}
          />
          <div className="space-y-3 px-5 py-4">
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
      <div className="grid gap-4 lg:grid-cols-2">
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
                  className="flex items-start gap-3 px-5 py-3 transition hover:bg-slate-50"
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
            {recentActivity.map((a) => (
              <li key={a.id} className="flex items-start gap-3 px-5 py-3">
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
              <tr className="border-b border-slate-100 text-left text-xs text-slate-500">
                <th className="px-5 py-3 font-medium">Course</th>
                <th className="px-5 py-3 text-right font-medium">Enquiries</th>
                <th className="px-5 py-3 text-right font-medium">Demos</th>
                <th className="px-5 py-3 text-right font-medium">Enrolled</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {coursePerformance.map((row) => (
                <tr key={row.course}>
                  <td className="px-5 py-3 font-medium text-slate-900">{row.course}</td>
                  <td className="px-5 py-3 text-right text-slate-700">{row.enquiries}</td>
                  <td className="px-5 py-3 text-right text-slate-700">{row.demos}</td>
                  <td className="px-5 py-3 text-right font-semibold text-emerald-700">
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
