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
  ChevronDown,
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
  const ownerInitials = institute.ownerName
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-200/70 bg-white">
        <div className="flex items-center gap-3 px-5 pb-5 pt-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <GraduationCap size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-bold leading-tight tracking-tight text-slate-900">AdmitAI</p>
            <p className="mt-0.5 truncate text-[11px] leading-tight text-slate-500">AI Chief Admissions Officer</p>
          </div>
        </div>

        {/* Institute switcher */}
        <div className="px-4 pb-5">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3.5 py-3">
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-slate-900">{institute.name}</p>
              <p className="mt-1 truncate text-[11px] leading-tight text-slate-500">
                {institute.city.split(',')[0]} • NEET/JEE
              </p>
            </div>
            <ChevronDown size={16} className="shrink-0 text-slate-400" />
          </div>
        </div>

        <nav className="nice-scroll flex-1 space-y-6 overflow-y-auto px-3 pb-4">
          {navGroups.map((group, gi) => (
            <div key={group.heading ?? `group-${gi}`}>
              {group.heading && (
                <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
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
                      `relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-all ${
                        isActive
                          ? 'bg-emerald-50 font-medium text-emerald-700 shadow-[inset_3px_0_0_0_#059669]'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`
                    }
                  >
                    <Icon size={18} className="shrink-0" />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User card */}
        <div className="border-t border-slate-100 px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[13px] font-semibold text-emerald-700">
              {ownerInitials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold leading-tight text-slate-900">{institute.ownerName}</p>
              <p className="mt-0.5 truncate text-[11px] leading-tight text-slate-500">Owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="ml-64 flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-10 flex h-9 items-center justify-center border-b border-amber-200/70 bg-amber-50 px-6">
          <p className="truncate text-center text-xs font-medium text-amber-800">
            Demo — frontend only · sample data · simulated AI · no real WhatsApp
          </p>
        </div>
        <main className="mx-auto w-full max-w-[1400px] flex-1 px-8 py-8">
          <Outlet />
        </main>
        <footer className="border-t border-slate-200/70 px-8 py-4 text-center text-[11px] text-slate-400">
          AdmitAI demo · {institute.name}, {institute.city} (sample) · Data resets from Settings →
          Reset demo data.
        </footer>
      </div>
    </div>
  );
}
