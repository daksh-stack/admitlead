/**
 * Settings page — route "/settings".
 *
 * Institute profile (read-only in the demo), WhatsApp connection status
 * (honestly not connected — this is a frontend-only demo), roles & team
 * with the PRD §12 permissions matrix, onboarding checklist, and the
 * danger zone (reset demo data).
 */
import { AlertTriangle, Check, CheckCircle2, Clock, MessageCircle, Minus, ShieldCheck, Trash2 } from 'lucide-react';
import { useStore } from '../lib/store';
import { auditLog } from '../data/sampleData';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';

const GUARDRAILS = [
  'Owner approval is required for discounts, broadcasts and price changes — the AI never sends them on its own.',
  'Opt-out is enforced instantly: a "STOP" reply marks the lead opted out and halts all automation for them.',
  'The AI answers only from the approved knowledge base — it never fabricates fees, discounts, results or ranks.',
  'DPDP consent-first messaging: no message goes to a lead without recorded consent.',
];

const PERMISSIONS: { action: string; Owner: string; Manager: string; Counselor: string; Viewer: string }[] = [
  { action: 'View dashboard', Owner: '✓', Manager: '✓', Counselor: '✓', Viewer: '✓' },
  { action: 'Manage leads', Owner: '✓', Manager: '✓', Counselor: '✓', Viewer: '—' },
  { action: 'Edit knowledge base', Owner: '✓', Manager: '✓', Counselor: '—', Viewer: '—' },
  { action: 'Manage sequences', Owner: '✓', Manager: '✓', Counselor: '—', Viewer: '—' },
  { action: 'View reports', Owner: '✓', Manager: '✓', Counselor: 'Limited', Viewer: '✓' },
  { action: 'Manage settings', Owner: '✓', Manager: '—', Counselor: '—', Viewer: '—' },
];

const ROLES = ['Owner', 'Manager', 'Counselor', 'Viewer'] as const;

const ONBOARDING = [
  { label: 'Add courses & batches', done: true },
  { label: 'Add FAQs', done: true },
  { label: 'Connect WhatsApp', done: false },
  { label: 'Import leads from Meta', done: false },
  { label: 'Invite counselors', done: true },
] as const;

function PermissionCell({ value }: { value: string }) {
  if (value === '✓') return <Check className="mx-auto h-4 w-4 text-emerald-600" />;
  if (value === '—') return <Minus className="mx-auto h-4 w-4 text-slate-300" />;
  return <span className="text-xs font-medium text-amber-700">{value}</span>;
}

export default function Settings() {
  const { state, institute, resetDemo } = useStore();

  const handleReset = () => {
    if (window.confirm('Reset all demo data to the original sample data?')) {
      resetDemo();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Institute profile, WhatsApp connection, roles and demo data. <SampleTag />
        </p>
      </div>

      <Card>
        <CardHeader title="Institute profile" subtitle="Read-only in this demo" />
        <div className="divide-y divide-slate-100">
          <label className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <span className="w-36 shrink-0 text-[13px] font-medium text-slate-500">Institute name</span>
            <input type="text" value={institute.name} disabled className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
          </label>
          <label className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <span className="w-36 shrink-0 text-[13px] font-medium text-slate-500">City</span>
            <input type="text" value={institute.city} disabled className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
          </label>
          <label className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <span className="w-36 shrink-0 text-[13px] font-medium text-slate-500">Address</span>
            <input type="text" value={institute.address} disabled className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
          </label>
          <label className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <span className="w-36 shrink-0 text-[13px] font-medium text-slate-500">Phone</span>
            <input type="text" value={institute.phone} disabled className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
          </label>
          <label className="flex flex-wrap items-center gap-4 px-5 py-3.5">
            <span className="w-36 shrink-0 text-[13px] font-medium text-slate-500">WhatsApp number</span>
            <input type="text" value={institute.whatsappNumber} disabled className="h-10 min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700" />
          </label>
        </div>
        <p className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Editing is disabled in the demo.
        </p>
      </Card>

      <Card>
        <CardHeader title="WhatsApp connection" subtitle="Meta WhatsApp Business API" />
        <div className="px-5 py-4">
          <div className="rounded-lg border border-red-200/70 bg-red-50 px-4 py-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-red-800">
              <AlertTriangle className="h-4 w-4" />
              Demo — not connected
            </p>
            <p className="mt-1 text-sm text-red-700">
              This frontend demo does not connect to WhatsApp Business API. In the real product,
              connect here with your Meta WhatsApp Business number.
            </p>
          </div>
          <div className="mt-4">
            <Btn disabled>
              <MessageCircle className="h-4 w-4" />
              Connect WhatsApp
            </Btn>
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader title="Roles & team" subtitle="Who can do what — permissions per PRD §12" />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Phone</th>
                <th className="px-5 py-3 font-medium">Active</th>
              </tr>
            </thead>
            <tbody>
              {state.counselors.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{c.name}</td>
                  <td className="px-5 py-3.5 text-slate-600">{c.role}</td>
                  <td className="px-5 py-3.5 text-slate-600">{c.email}</td>
                  <td className="px-5 py-3.5 text-slate-600">{c.phone}</td>
                  <td className="px-5 py-3.5 text-slate-600">{c.active ? 'Yes' : 'No'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="overflow-x-auto border-t border-slate-100">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Permission</th>
                {ROLES.map((role) => (
                  <th key={role} className="px-5 py-3 text-center font-medium">
                    {role}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMISSIONS.map((row) => (
                <tr key={row.action} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{row.action}</td>
                  {ROLES.map((role) => (
                    <td key={role} className="px-5 py-3 text-center">
                      <PermissionCell value={row[role]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardHeader title="Onboarding checklist" subtitle="Getting the institute set up" />
        <ul className="divide-y divide-slate-100 px-5">
          {ONBOARDING.map((item) => (
            <li key={item.label} className="flex items-center gap-3 py-3.5 text-sm">
              {item.done ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <Clock className="h-5 w-5 shrink-0 text-amber-500" />
              )}
              <span className={item.done ? 'text-slate-700' : 'text-slate-500'}>{item.label}</span>
              <span
                className={`ml-auto rounded-full px-2 py-0.5 text-xs font-medium ${
                  item.done ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}
              >
                {item.done ? 'Done' : 'Pending'}
              </span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardHeader title="Guardrails" subtitle="Governance rules the AI operates under" />
        <ul className="divide-y divide-slate-100 px-5">
          {GUARDRAILS.map((g) => (
            <li key={g} className="flex items-start gap-2.5 py-3.5 text-sm leading-relaxed text-slate-700">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              {g}
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <CardHeader
          title="Audit log (sample)"
          subtitle="Every AI action, recommendation and data change is logged — governance layer."
          right={<SampleTag />}
        />
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Time</th>
                <th className="px-5 py-3 font-medium">Actor</th>
                <th className="px-5 py-3 font-medium">Action</th>
                <th className="px-5 py-3 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody>
              {(auditLog ?? []).map((e) => (
                <tr key={e.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50 last:border-0">
                  <td className="whitespace-nowrap px-5 py-3 text-slate-500">{e.time}</td>
                  <td className="whitespace-nowrap px-5 py-3 font-medium text-slate-800">{e.actor}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-700">{e.action}</td>
                  <td className="px-5 py-3.5 text-slate-600">{e.detail}</td>
                </tr>
              ))}
              {(auditLog ?? []).length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-6 text-sm text-slate-500">
                    No audit events in the sample data yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="border-red-200">
        <CardHeader title="Danger zone" subtitle="Irreversible actions for this demo" />
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="text-sm font-medium text-slate-800">Reset demo data</p>
            <p className="text-xs text-slate-500">
              Restores all leads, chats, bookings and knowledge-base edits to the original sample data.
            </p>
          </div>
          <Btn variant="danger" onClick={handleReset}>
            <Trash2 className="h-4 w-4" />
            Reset demo data
          </Btn>
        </div>
      </Card>
    </div>
  );
}
