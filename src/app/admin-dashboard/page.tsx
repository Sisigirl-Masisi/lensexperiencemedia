import React from 'react';
import AdminSidebar from './components/AdminSidebar';
import AdminTopbar from './components/AdminTopbar';
import AdminMetricsGrid from './components/AdminMetricsGrid';
import BookingRequestsTable from './components/BookingRequestsTable';
import AdminChartsRow from './components/AdminChartsRow';

export default function AdminDashboardPage() {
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
              <p className="text-sm text-muted-foreground mt-1">
                Wednesday, 9 July 2026 — Last updated 2 minutes ago
              </p>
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