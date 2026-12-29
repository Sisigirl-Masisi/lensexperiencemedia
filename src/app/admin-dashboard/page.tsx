import React from 'react';
import AdminSidebar from './components/AdminSidebar';
import AdminTopbar from './components/AdminTopbar';
import AdminMetricsGrid from './components/AdminMetricsGrid';
import BookingRequestsTable from './components/BookingRequestsTable';
import AdminChartsRow from './components/AdminChartsRow';

// Always render fresh, so the date below is never stale.
export const dynamic = 'force-dynamic';

export default function AdminDashboardPage() {
  const today = new Date().toLocaleDateString('en-ZA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Africa/Johannesburg',
  });

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto px-6 xl:px-8 py-8">
          <div className="max-w-screen-2xl mx-auto space-y-8">
            {/* Page Header */}
            <div>
              <h1 className="text-2xl font-700 text-foreground">Dashboard Overview</h1>
              <p className="text-sm text-muted-foreground mt-1">{today}</p>
            </div>

            {/* KPI Cards */}
            <AdminMetricsGrid />

            {/* Charts */}
            <AdminChartsRow />

            {/* Booking Requests */}
            <BookingRequestsTable />
          </div>
        </main>
      </div>
    </div>
  );
}