import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import AdminTopbar from '../components/AdminTopbar';
import BookingRequestsTable from '../components/BookingRequestsTable';

export default function BookingsPage() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <AdminTopbar />
        <main className="flex-1 overflow-y-auto px-6 xl:px-8 py-8">
          <div className="max-w-screen-2xl mx-auto space-y-8">
            <div>
              <h1 className="text-2xl font-700 text-foreground">Booking Requests</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Enquiries sent through the contact form on your website.
              </p>
            </div>
            <BookingRequestsTable />
          </div>
        </main>
      </div>
    </div>
  );
}