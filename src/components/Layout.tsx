/**
 * App shell: grouped sidebar navigation + top demo banner + outlet.
 * Every page renders under this layout so the "frontend-only demo"
 * banner is visible everywhere (honesty requirement for the pitch).
 */
import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  GraduationCap,
  HeartHandshake,
  KanbanSquare,
  LayoutDashboard,
  ListChecks,
  Megaphone,
  MessageSquareText,
  PenLine,
  Repeat2,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react';
import { useStore } from '../lib/store';

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  end?: boolean;
};

const navGroups: { heading?: string; items: NavItem[] }[] = [
  {
    heading: 'Overview',
    items: [
      { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/advisor', label: 'Growth Advisor', icon: Sparkles },
    ],
  },
  {
    heading: 'Admissions',
    items: [
      { to: '/inbox', label: 'Omnichannel Inbox', icon: MessageSquareText },
      { to: '/pipeline', label: 'Pipeline', icon: KanbanSquare },
      { to: '/actions', label: 'Next Actions', icon: ListChecks },
      { to: '/demos', label: 'Demo Classes', icon: CalendarCheck },
      { to: '/campaigns', label: 'Campaigns', icon: Megaphone },
    ],
  },
  {
    heading: 'Intelligence',
    items: [
      { to: '/knowledge', label: 'Knowledge Base', icon: BookOpen },
      { to: '/studio', label: 'Content Studio', icon: PenLine },
      { to: '/sequences', label: 'Follow-ups', icon: Repeat2 },
    ],
  },
  {
    heading: 'Students',
    items: [
      { to: '/retention', label: 'Retention', icon: HeartHandshake },
      { to: '/reports', label: 'Reports', icon: BarChart3 },
    ],
  },
  {
    items: [{ to: '/settings', label: 'Settings', icon: Settings }],
  },
];

export default function Layout() {
  const { institute } = useStore();
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-60 flex-col bg-slate-900 text-slate-300">
        <div className="flex items-center gap-2.5 px-5 pb-4 pt-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <GraduationCap size={20} />
          </span>
          <div>
            <p className="text-base font-bold leading-tight text-white">AdmitAI</p>
            <p className="text-[11px] leading-tight text-slate-400">AI Chief Admissions Officer</p>
          </div>
        </div>
        <div className="mx-5 mb-3 rounded-lg bg-slate-800 px-3 py-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
            <Users size={13} /> {institute.name}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">{institute.city} · Sample institute</p>
        </div>
        <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-3 nice-scroll">
          {navGroups.map((group, gi) => (
            <div key={group.heading ?? `group-${gi}`}>
              {group.heading && (
                <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  {group.heading}
                </p>
              )}
              <div className="space-y-0.5">
                {group.items.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                        isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      }`
                    }
                  >
                    <Icon size={17} />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <div className="border-t border-slate-800 px-5 py-3">
          <p className="text-[11px] leading-snug text-slate-400">
            Frontend-only demo · No backend · No real WhatsApp · All data is labelled sample.
          </p>
        </div>
      </aside>

      {/* Main column */}
      <div className="ml-60 flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-10 border-b border-amber-200 bg-amber-50 px-6 py-2">
          <p className="text-center text-xs font-medium text-amber-800">
            <span className="font-bold">DEMO — frontend only, sample data.</span> No backend, no real
            WhatsApp, no real students. Built to pitch the AdmitAI idea to a client.
          </p>
        </div>
        <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-6">
          <Outlet />
        </main>
        <footer className="border-t border-slate-200 px-6 py-3 text-center text-[11px] text-slate-400">
          AdmitAI demo · {institute.name}, {institute.city} (sample) · Data resets from Settings →
          Reset demo data.
        </footer>
      </div>
    </div>
  );
}
