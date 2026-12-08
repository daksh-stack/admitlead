/**
 * Shared presentational components — small, unstyled-logic-free helpers
 * used across pages. Keep page-specific logic in the pages themselves.
 */
import type { ReactNode } from 'react';
import type { LeadCategory } from '../types';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-slate-200/60 bg-white shadow-card ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
      <div>
        <h2 className="text-[15px] font-semibold leading-snug text-slate-900">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

/** "SAMPLE" label — every number in the demo carries one of these. */
export function SampleTag({ children = 'Sample data' }: { children?: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-700 ring-1 ring-inset ring-amber-200">
      {children}
    </span>
  );
}

const categoryStyles: Record<LeadCategory, string> = {
  Hot: 'bg-red-50 text-red-700 ring-red-200',
  Warm: 'bg-amber-50 text-amber-700 ring-amber-200',
  Cold: 'bg-sky-50 text-sky-700 ring-sky-200',
  Invalid: 'bg-slate-100 text-slate-500 ring-slate-200',
  Lost: 'bg-slate-100 text-slate-500 ring-slate-200',
};

export function CategoryBadge({ category, score }: { category: LeadCategory; score?: number }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${categoryStyles[category]}`}
      title={score !== undefined ? `Lead score: ${score}/100` : undefined}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
      {category}
      {score !== undefined && <span className="font-medium opacity-75">· {score}</span>}
    </span>
  );
}

export function StagePill({ stage }: { stage: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
      {stage}
    </span>
  );
}

export function Btn({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled,
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const styles = {
    primary: 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 hover:shadow',
    secondary: 'bg-white text-slate-700 shadow-sm ring-1 ring-inset ring-slate-200 hover:bg-slate-50',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700 hover:shadow',
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

/** WhatsApp-style double tick (read = emerald). */
export function Ticks({ status }: { status: 'sent' | 'delivered' | 'read' }) {
  const color = status === 'read' ? 'text-sky-500' : 'text-slate-400';
  return (
    <span className={`inline-flex ${color}`} title={status}>
      <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor" aria-hidden>
        <path d="M11.07.65l-5.5 6.2L3.5 4.9 2.5 5.9l3.07 2.95L12.07 1.65 11.07.65zM15.07.65l-5.5 6.2-1.07-1.07-1 1 2.07 2.07 6.5-7.2-1-1z" />
      </svg>
    </span>
  );
}

/** Simple horizontal bar used for funnel / distribution charts (pure CSS). */
export function BarRow({ label, value, max, color = 'bg-emerald-500', suffix }: { label: string; value: number; max: number; color?: string; suffix?: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-32 shrink-0 truncate text-[13px] text-slate-600">{label}</span>
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.max(2, (value / max) * 100)}%` }} />
      </div>
      <span className="w-16 shrink-0 text-right text-[13px] font-semibold text-slate-700">
        {value}
        {suffix ? ` ${suffix}` : ''}
      </span>
    </div>
  );
}
