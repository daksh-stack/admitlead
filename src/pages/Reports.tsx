/**
 * Reports page — route "/reports".
 *
 * 7-day trend as a pure-SVG grouped bar chart (no chart library),
 * source-wise conversion, counselor performance, campaign performance,
 * and a CSV export of all leads. Every figure is sample data.
 */
import { Download } from 'lucide-react';
import { useStore } from '../lib/store';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';
import { counselorName, leadsBySource, trendDaily } from '../data/sampleData';

// ---------------------------------------------------------------------------
// Pure-SVG grouped bar chart
// ---------------------------------------------------------------------------
const CHART_W = 720;
const CHART_H = 280;
const PAD_LEFT = 36;
const PAD_BOTTOM = 28;
const PAD_TOP = 12;

const SERIES = [
  { key: 'enquiries', label: 'Enquiries', color: '#059669' },
  { key: 'demos', label: 'Demos booked', color: '#f59e0b' },
  { key: 'enrolled', label: 'Enrolled', color: '#0f766e' },
] as const;

function TrendChart() {
  const max = Math.max(...trendDaily.flatMap((d) => [d.enquiries, d.demos, d.enrolled]));
  const innerW = CHART_W - PAD_LEFT - 8;
  const innerH = CHART_H - PAD_TOP - PAD_BOTTOM;
  const groupW = innerW / trendDaily.length;
  const barW = Math.min(18, (groupW - 16) / SERIES.length);

  return (
    <div className="overflow-x-auto px-5 py-4">
      <svg
        viewBox={`0 0 ${CHART_W} ${CHART_H}`}
        className="min-w-[560px] w-full"
        role="img"
        aria-label="7-day trend of enquiries, demos booked and enrollments"
      >
        {[0, 0.5, 1].map((f) => {
          const y = PAD_TOP + innerH * (1 - f);
          return (
            <g key={f}>
              <line x1={PAD_LEFT} x2={CHART_W - 8} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x={PAD_LEFT - 6} y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                {Math.round(max * f)}
              </text>
            </g>
          );
        })}
        {trendDaily.map((d, gi) => {
          const groupX = PAD_LEFT + gi * groupW;
          const totalW = SERIES.length * barW + (SERIES.length - 1) * 3;
          const startX = groupX + (groupW - totalW) / 2;
          return (
            <g key={d.day}>
              {SERIES.map((s, si) => {
                const value = d[s.key];
                const h = (value / max) * innerH;
                return (
                  <rect
                    key={s.key}
                    x={startX + si * (barW + 3)}
                    y={PAD_TOP + innerH - h}
                    width={barW}
                    height={h}
                    rx="3"
                    fill={s.color}
                  >
                    <title>{`${s.label} — ${d.day}: ${value}`}</title>
                  </rect>
                );
              })}
              <text
                x={groupX + groupW / 2}
                y={CHART_H - 8}
                textAnchor="middle"
                fontSize="12"
                fill="#475569"
              >
                {d.day}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-4">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5 text-xs text-slate-600">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// CSV export
// ---------------------------------------------------------------------------
const CSV_COLUMNS = [
  'Name',
  'Phone',
  'Course',
  'Class',
  'Target Year',
  'Source',
  'Campaign',
  'Stage',
  'Category',
  'Score',
  'Counselor',
  'Consent',
  'Location',
  'Created',
] as const;

function csvCell(value: string | number): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

export default function Reports() {
  const { state } = useStore();

  const exportCsv = () => {
    const rows = state.leads.map((lead) =>
      [
        lead.name,
        lead.phone,
        lead.course,
        lead.classLevel,
        lead.targetYear,
        lead.source,
        lead.campaign,
        lead.stage,
        lead.category,
        lead.score,
        counselorName(lead.counselorId),
        lead.consent,
        lead.location,
        lead.createdAt,
      ]
        .map(csvCell)
        .join(','),
    );
    const csv = [CSV_COLUMNS.map(csvCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'admitai-leads-sample.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const campaignRows = Object.entries(
    state.leads.reduce<Record<string, { leads: number; enrolled: number }>>((acc, lead) => {
      const row = acc[lead.campaign] ?? { leads: 0, enrolled: 0 };
      row.leads += 1;
      if (lead.stage === 'Enrolled') row.enrolled += 1;
      acc[lead.campaign] = row;
      return acc;
    }, {}),
  )
    .map(([campaign, counts]) => ({ campaign, ...counts }))
    .sort((a, b) => b.leads - a.leads);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Reports</h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Pipeline performance over the last 7 days. <SampleTag />
          </p>
        </div>
        <Btn onClick={exportCsv}>
          <Download className="h-4 w-4" />
          Export leads CSV
        </Btn>
      </div>

      <p className="rounded-lg border border-amber-200/70 bg-amber-50 px-4 py-2.5 text-[13px] text-amber-800">
        CSV export downloads sample data from this demo only.
      </p>

      <Card>
        <CardHeader
          title="7-day trend"
          subtitle="Enquiries, demos booked and enrollments per day"
          right={<SampleTag />}
        />
        <TrendChart />
      </Card>

      <Card>
        <CardHeader title="Source-wise conversion" subtitle="Enquiries and enrollments by lead source" />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Source</th>
                <th className="px-5 py-3 text-right font-medium">Enquiries</th>
                <th className="px-5 py-3 text-right font-medium">Enrolled</th>
                <th className="px-5 py-3 text-right font-medium">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {leadsBySource.map((row) => (
                <tr key={row.source} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{row.source}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{row.count}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{row.enrolled}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-800">
                    {row.count > 0 ? ((row.enrolled / row.count) * 100).toFixed(1) : '0.0'}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Counselor performance"
          subtitle="Leads assigned, demos booked and enrollments per counselor (Owner excluded — no leads assigned)"
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Counselor</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 text-right font-medium">Leads assigned</th>
                <th className="px-5 py-3 text-right font-medium">Demos booked</th>
                <th className="px-5 py-3 text-right font-medium">Enrollments</th>
              </tr>
            </thead>
            <tbody>
              {state.counselors
                .filter((c) => c.role !== 'Owner')
                .map((c) => (
                  <tr key={c.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                    <td className="px-5 py-3.5 font-medium text-slate-800">{c.name}</td>
                    <td className="px-5 py-3.5 text-slate-600">{c.role}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{c.leadsAssigned}</td>
                    <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{c.demosBooked}</td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-800">{c.enrollments}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardHeader title="Campaign performance" subtitle="Leads and enrollments grouped by campaign" />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Campaign</th>
                <th className="px-5 py-3 text-right font-medium">Leads</th>
                <th className="px-5 py-3 text-right font-medium">Enrolled</th>
                <th className="px-5 py-3 text-right font-medium">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {campaignRows.map((row) => (
                <tr key={row.campaign} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{row.campaign}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{row.leads}</td>
                  <td className="px-5 py-3.5 text-right tabular-nums text-slate-600">{row.enrolled}</td>
                  <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-800">
                    {row.leads > 0 ? ((row.enrolled / row.leads) * 100).toFixed(1) : '0.0'}%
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
