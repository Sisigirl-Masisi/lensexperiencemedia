'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle, Circle, Eye, Trash2, Mail, Phone, Calendar, ChevronUp, ChevronDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

type BookingRequest = {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  message: string;
  status: 'unread' | 'read';
  receivedAt: string;
};

const eventTypeBadgeColor: Record<string, string> = {
  'Wedding Photography': 'bg-primary/15 text-gold border-gold/20',
  'Traditional Wedding': 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  'Graduation Photography': 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  'Birthday Photography': 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  'Couples Session': 'bg-pink-500/15 text-pink-400 border-pink-500/20',
  'Corporate Photography': 'bg-slate-500/15 text-slate-400 border-slate-500/20',
  'Family Portraits': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
  'Lifestyle Photography': 'bg-teal-500/15 text-teal-400 border-teal-500/20',
  'Lifestyle Session': 'bg-teal-500/15 text-teal-400 border-teal-500/20',
  'Creative Shoot': 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20',
  'Event Coverage': 'bg-orange-500/15 text-orange-400 border-orange-500/20',
};

type SortField = 'clientName' | 'eventType' | 'preferredDate' | 'receivedAt' | 'status';
type SortDir = 'asc' | 'desc';

export default function BookingRequestsTable() {
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [sortField, setSortField] = useState<SortField>('receivedAt');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/api/admin/booking-requests', { cache: 'no-store' });
        if (res.status === 401 || res.status === 403) {
          window.location.href = '/admin-login';
          return;
        }
        const json = await res.json();
        if (!res.ok || !json.ok) throw new Error(json.error || 'Could not load requests.');
        if (!cancelled) setBookings(json.bookings);
      } catch (e) {
        if (!cancelled) setLoadError(e instanceof Error ? e.message : 'Could not load requests.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDir('desc');
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const res = await fetch(`/api/admin/booking-requests/${id}`, { method: 'PATCH' });
      if (!res.ok) throw new Error();
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'read' } : b)));
      toast.success('Marked as read');
    } catch {
      toast.error('Could not update. Please try again.');
    }
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm('Delete this booking request? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/booking-requests/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      setBookings((prev) => prev.filter((b) => b.id !== id));
      toast.success('Booking request deleted');
    } catch {
      toast.error('Could not delete. Please try again.');
    }
  };

  const filtered = bookings.filter((b) => {
    if (filter === 'unread') return b.status === 'unread';
    if (filter === 'read') return b.status === 'read';
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    const cmp = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const unreadCount = bookings.filter((b) => b.status === 'unread').length;

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ChevronUp size={12} className="text-muted-foreground/40" />;
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="text-gold" />
      : <ChevronDown size={12} className="text-gold" />;
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-700 text-foreground">Booking Requests</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-700">
              {unreadCount} unread
            </span>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
          {(['all', 'unread', 'read'] as const).map((f) => (
            <button
              key={`filter-tab-${f}`}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded text-xs font-600 transition-all duration-200 capitalize ${
                filter === f
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {f === 'all' ? `All (${bookings.length})` : f === 'unread' ? `Unread (${bookings.filter((b) => b.status === 'unread').length})` : `Read (${bookings.filter((b) => b.status === 'read').length})`}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-6 py-3">
                <button
                  onClick={() => toggleSort('status')}
                  className="flex items-center gap-1 text-xs font-600 tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  Status <SortIcon field="status" />
                </button>
              </th>
              <th className="text-left px-4 py-3">
                <button
                  onClick={() => toggleSort('clientName')}
                  className="flex items-center gap-1 text-xs font-600 tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  Client <SortIcon field="clientName" />
                </button>
              </th>
              <th className="text-left px-4 py-3 hidden md:table-cell">
                <button
                  onClick={() => toggleSort('eventType')}
                  className="flex items-center gap-1 text-xs font-600 tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  Event Type <SortIcon field="eventType" />
                </button>
              </th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">
                <button
                  onClick={() => toggleSort('preferredDate')}
                  className="flex items-center gap-1 text-xs font-600 tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  Preferred Date <SortIcon field="preferredDate" />
                </button>
              </th>
              <th className="text-left px-4 py-3 hidden xl:table-cell">
                <span className="text-xs font-600 tracking-wide uppercase text-muted-foreground">
                  Contact
                </span>
              </th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">
                <button
                  onClick={() => toggleSort('receivedAt')}
                  className="flex items-center gap-1 text-xs font-600 tracking-wide uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  Received <SortIcon field="receivedAt" />
                </button>
              </th>
              <th className="text-right px-6 py-3">
                <span className="text-xs font-600 tracking-wide uppercase text-muted-foreground">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center">
                  <Loader2 size={20} className="animate-spin text-gold inline-block" />
                </td>
              </tr>
            )}
            {!loading && loadError && (
              <tr>
                <td colSpan={7} className="px-6 py-10 text-center text-sm text-red-400">
                  {loadError}
                </td>
              </tr>
            )}
            {!loading && !loadError && sorted.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                      <Mail size={18} className="text-muted-foreground" />
                    </div>
                    <p className="text-sm font-600 text-foreground">No booking requests</p>
                    <p className="text-xs text-muted-foreground">
                      {filter !== 'all' ? `No ${filter} requests found.` : 'New booking requests will appear here when clients submit the contact form.'}
                    </p>
                  </div>
                </td>
              </tr>
            )}
            {sorted.map((booking) => (
              <React.Fragment key={booking.id}>
                <tr
                  className={`table-row-hover border-b border-border/50 transition-colors ${
                    booking.status === 'unread' ? 'bg-amber-500/3' : ''
                  }`}
                >
                  {/* Status */}
                  <td className="px-6 py-4">
                    {booking.status === 'unread' ? (
                      <span className="flex items-center gap-1.5 text-xs font-600 text-amber-400">
                        <Circle size={8} className="fill-amber-400" />
                        Unread
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs font-500 text-muted-foreground">
                        <CheckCircle size={8} className="fill-muted-foreground" />
                        Read
                      </span>
                    )}
                  </td>

                  {/* Client */}
                  <td className="px-4 py-4">
                    <div>
                      <p className={`text-sm font-600 leading-tight ${booking.status === 'unread' ? 'text-foreground' : 'text-foreground/80'}`}>
                        {booking.clientName}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[160px]">
                        {booking.email}
                      </p>
                    </div>
                  </td>

                  {/* Event Type */}
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className={`inline-block px-2.5 py-1 rounded border text-xs font-500 ${eventTypeBadgeColor[booking.eventType] ?? 'bg-muted text-muted-foreground border-border'}`}>
                      {booking.eventType}
                    </span>
                  </td>

                  {/* Preferred Date */}
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar size={12} className="text-gold shrink-0" />
                      <span className="stat-number">
                        {booking.preferredDate
                          ? new Date(booking.preferredDate).toLocaleDateString('en-ZA', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '—'}
                      </span>
                    </div>
                  </td>

                  {/* Contact */}
                  <td className="px-4 py-4 hidden xl:table-cell">
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${booking.email}`}
                        className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
                        title={`Email ${booking.clientName}`}
                      >
                        <Mail size={12} />
                      </a>
                      <a
                        href={`tel:${booking.phone}`}
                        className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-gold hover:border-gold/40 transition-all duration-200"
                        title={`Call ${booking.clientName}`}
                      >
                        <Phone size={12} />
                      </a>
                    </div>
                  </td>

                  {/* Received */}
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <span className="text-xs text-muted-foreground stat-number">
                      {new Date(booking.receivedAt).toLocaleDateString('en-ZA', {
                        day: '2-digit',
                        month: 'short',
                      })}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
                        className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-gold/40 transition-all duration-200"
                        title="View message"
                      >
                        <Eye size={13} />
                      </button>
                      {booking.status === 'unread' && (
                        <button
                          onClick={() => markAsRead(booking.id)}
                          className="w-7 h-7 rounded border border-amber-500/30 flex items-center justify-center text-amber-400 hover:bg-amber-500/10 transition-all duration-200"
                          title="Mark as read"
                        >
                          <CheckCircle size={13} />
                        </button>
                      )}
                      <button
                        onClick={() => deleteBooking(booking.id)}
                        className="w-7 h-7 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-red-400 hover:border-red-500/30 transition-all duration-200"
                        title="Delete booking request — this cannot be undone"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Expanded Message Row */}
                {expandedId === booking.id && (
                  <tr key={`${booking.id}-expanded`} className="bg-muted/20 border-b border-border/50">
                    <td colSpan={7} className="px-6 py-4">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="flex-1">
                          <p className="text-xs font-600 tracking-wide uppercase text-muted-foreground mb-2">
                            Message from {booking.clientName}
                          </p>
                          <p className="text-sm text-foreground leading-relaxed">
                            {booking.message}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <a
                            href={`mailto:${booking.email}?subject=Re: ${booking.eventType} Inquiry`}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-gold text-primary-foreground text-xs font-600 rounded hover:bg-gold-light transition-colors"
                          >
                            <Mail size={12} />
                            Reply by Email
                          </a>
                          {booking.phone && (
                          <a
                            href={`https://wa.me/${booking.phone.replace(/[^\d]/g, '')}`}
                            className="inline-flex items-center gap-2 px-4 py-2 border border-emerald-500/40 text-emerald-400 text-xs font-600 rounded hover:bg-emerald-500/10 transition-colors"
                          >
                            <Phone size={12} />
                            WhatsApp
                          </a>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 py-4 border-t border-border bg-muted/10">
        <p className="text-xs text-muted-foreground">
          Showing <span className="text-foreground font-600">{sorted.length}</span> of{' '}
          <span className="text-foreground font-600">{bookings.length}</span> requests
        </p>
        <p className="text-xs text-muted-foreground">
          {unreadCount > 0 ? (
            <span className="text-amber-400 font-600">{unreadCount} awaiting response</span>
          ) : (
            <span className="text-emerald-400 font-600">All requests reviewed</span>
          )}
        </p>
      </div>
    </div>
  );
}