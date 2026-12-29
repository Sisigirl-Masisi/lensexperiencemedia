import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// GET /api/admin/booking-requests -> all requests, newest first
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { data, error } = await getSupabaseAdmin()
    .from('booking_requests')
    .select('id, name, email, phone, event_type, preferred_date, message, status, created_at')
    .order('created_at', { ascending: false })
    .limit(500);

  if (error) {
    console.error('admin list failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not load requests.' }, { status: 500 });
  }

  // Shape matches what BookingRequestsTable expects.
  const bookings = (data ?? []).map((r) => ({
    id: r.id,
    clientName: r.name,
    email: r.email,
    phone: r.phone ?? '',
    eventType: r.event_type,
    preferredDate: r.preferred_date ?? '',
    message: r.message ?? '',
    status: r.status as 'unread' | 'read',
    receivedAt: r.created_at,
  }));

  return NextResponse.json({ ok: true, bookings });
}