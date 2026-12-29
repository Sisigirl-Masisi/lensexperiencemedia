import { NextResponse } from 'next/server';
import { bookingSchema } from '@/lib/booking';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { sendBookingAlert } from '@/lib/notify';

export const runtime = 'nodejs';

// Best-effort rate limit: 5 requests per 10 minutes per IP (in-memory).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Invalid form data.';
    return NextResponse.json({ ok: false, error: first }, { status: 400 });
  }

  const d = parsed.data;
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from('booking_requests').insert({
    name: d.name,
    email: d.email,
    phone: d.phone || null,
    event_type: d.eventType,
    preferred_date: d.preferredDate || null,
    message: d.message || null,
  });

  if (error) {
    console.error('booking_requests insert failed:', error.message);
    return NextResponse.json(
      { ok: false, error: 'Something went wrong. Please try WhatsApp or email instead.' },
      { status: 500 }
    );
  }

  // Saved. Now tell the owner. This never fails the request (errors are logged inside).
  await sendBookingAlert(d);

  return NextResponse.json({ ok: true }, { status: 201 });
}