/**
 * Demo Classes — available demo slots + bookings (frontend-only demo).
 *
 * All data comes from the store (sample data). Reminders are simulated:
 * nothing is actually sent.
 */
import { useMemo, useState } from 'react';
import { CalendarCheck, Check, Clock, Info, Users, X } from 'lucide-react';
import { useStore } from '../lib/store';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';
import type { DemoStatus } from '../types';

const STATUS_STYLES: Record<DemoStatus, string> = {
  Booked: 'bg-amber-50 text-amber-700 ring-amber-200',
  Attended: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'No-show': 'bg-red-50 text-red-700 ring-red-200',
  Rescheduled: 'bg-sky-50 text-sky-700 ring-sky-200',
  Cancelled: 'bg-slate-100 text-slate-500 ring-slate-200',
};

const formatSlotDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

export default function Demos() {
  const { state, dispatch } = useStore();
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | DemoStatus>('all');

  const slotsByDate = useMemo(() => {
    const sorted = [...state.demoSlots].sort((a, b) =>
      a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date),
    );
    const groups = new Map<string, typeof sorted>();
    for (const slot of sorted) {
      const list = groups.get(slot.date) ?? [];
      list.push(slot);
      groups.set(slot.date, list);
    }
    return [...groups.entries()];
  }, [state.demoSlots]);

  const filteredBookings = useMemo(
    () =>
      state.demoBookings.filter(
        (b) =>
          (courseFilter === 'all' || b.courseId === courseFilter) &&
          (statusFilter === 'all' || b.status === statusFilter),
      ),
    [state.demoBookings, courseFilter, statusFilter],
  );

  const totalBooked = state.demoBookings.length;
  const attended = state.demoBookings.filter((b) => b.status === 'Attended').length;
  const noShows = state.demoBookings.filter((b) => b.status === 'No-show').length;
  const attendancePct = totalBooked > 0 ? Math.round((attended / totalBooked) * 100) : 0;

  const stats = [
    { label: 'Total booked', value: totalBooked },
    { label: 'Attended', value: attended },
    { label: 'No-shows', value: noShows },
    { label: 'Attendance %', value: `${attendancePct}%` },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900">
            <CalendarCheck size={22} className="text-emerald-600" />
            Demo Classes
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Free demo slots and bookings — all sample data.
          </p>
        </div>
        <SampleTag>Sample data</SampleTag>
      </div>

      {/* Counts */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-[13px] font-medium text-slate-500">{s.label}</p>
            <p className="mt-1 text-[28px] font-semibold tracking-tight text-slate-900">{s.value}</p>
          </Card>
        ))}
      </div>

      {/* Slot grid grouped by date */}
      <Card>
        <CardHeader
          title="Available demo slots"
          subtitle="Grouped by date — booking a slot from the Inbox updates the seats here."
        />
        <div className="space-y-5 px-5 py-4">
          {slotsByDate.map(([date, slots]) => (
            <div key={date}>
              <p className="mb-2 text-sm font-semibold text-slate-900">{formatSlotDate(date)}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {slots.map((slot) => {
                  const course = state.courses.find((c) => c.id === slot.courseId);
                  const seatsLeft = slot.capacity - slot.booked;
                  const pct = slot.capacity > 0 ? (slot.booked / slot.capacity) * 100 : 0;
                  return (
                    <div
                      key={slot.id}
                      className="rounded-lg border border-slate-200 bg-white p-4 transition-all hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-slate-900">
                          {course?.name ?? slot.courseId}
                        </p>
                        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                          {slot.mode}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <Clock size={13} /> {slot.time}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                        <Users size={13} /> {slot.booked}/{slot.capacity} booked
                        {seatsLeft > 0 ? ` · ${seatsLeft} seats left` : ' · Full'}
                      </p>
                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${seatsLeft === 0 ? 'bg-red-400' : 'bg-emerald-500'}`}
                          style={{ width: `${Math.min(100, pct)}%` }}
                        />
                      </div>
                      {seatsLeft === 0 && (
                        <p className="mt-2 text-xs font-semibold text-red-600">Full</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          {slotsByDate.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-500">No demo slots available.</p>
          )}
        </div>
      </Card>

      {/* Reminders note */}
      <div className="flex items-start gap-2 rounded-lg border border-sky-200/70 bg-sky-50 px-4 py-2.5 text-[13px] leading-relaxed text-sky-800">
        <Info size={16} className="mt-0.5 shrink-0" />
        <p>
          Reminders are simulated: 24h and 2h WhatsApp reminders are shown as scheduled in this
          demo — nothing is actually sent.
        </p>
      </div>

      {/* Bookings */}
      <Card>
        <CardHeader
          title="Demo bookings"
          subtitle="Mark attendance after each demo — attended demos add +30 to the lead score."
          right={
            <div className="flex flex-wrap gap-2">
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-emerald-500"
                aria-label="Filter by course"
              >
                <option value="all">All courses</option>
                {state.courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | DemoStatus)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-[13px] font-medium text-slate-700 outline-none focus:border-emerald-500"
                aria-label="Filter by status"
              >
                <option value="all">All statuses</option>
                {(['Booked', 'Attended', 'No-show', 'Rescheduled', 'Cancelled'] as DemoStatus[]).map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ),
                )}
              </select>
            </div>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wider text-slate-400">
                <th className="px-5 py-3 font-medium">Lead</th>
                <th className="px-3 py-3 font-medium">Course</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium">Time</th>
                <th className="px-3 py-3 font-medium">Mode</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Reminders</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking) => {
                const lead = state.leads.find((l) => l.id === booking.leadId);
                const course = state.courses.find((c) => c.id === booking.courseId);
                const actionable = booking.status === 'Booked' || booking.status === 'Rescheduled';
                return (
                  <tr key={booking.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {lead?.name ?? 'Unknown lead'}
                    </td>
                    <td className="px-3 py-3.5 text-slate-600">{course?.name ?? booking.courseId}</td>
                    <td className="px-3 py-3.5 text-slate-600">{formatSlotDate(booking.date)}</td>
                    <td className="px-3 py-3.5 text-slate-600">{booking.time}</td>
                    <td className="px-3 py-3.5 text-slate-600">{booking.mode}</td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${STATUS_STYLES[booking.status]}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      {booking.remindersSent.length > 0 ? (
                        <span className="flex flex-wrap gap-1">
                          {booking.remindersSent.map((r) => (
                            <span
                              key={r}
                              className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              {r}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">No reminders yet</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      {actionable ? (
                        <span className="flex flex-wrap gap-1.5">
                          <Btn
                            onClick={() =>
                              dispatch({ type: 'SET_DEMO_STATUS', bookingId: booking.id, status: 'Attended' })
                            }
                            className="px-2.5 py-1.5 text-xs"
                          >
                            <Check size={13} /> Mark attended
                          </Btn>
                          <Btn
                            variant="secondary"
                            onClick={() =>
                              dispatch({ type: 'SET_DEMO_STATUS', bookingId: booking.id, status: 'No-show' })
                            }
                            className="px-2.5 py-1.5 text-xs"
                          >
                            <X size={13} /> Mark no-show
                          </Btn>
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredBookings.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-slate-500">
              No bookings match the selected filters.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
