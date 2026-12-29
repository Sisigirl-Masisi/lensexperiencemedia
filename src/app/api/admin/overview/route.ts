import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TZ = 'Africa/Johannesburg';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-12" for a date, in South African time
function yearMonth(d: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit' }).formatToParts(d);
  const y = parts.find((p) => p.type === 'year')!.value;
  const m = parts.find((p) => p.type === 'month')!.value;
  return `${y}-${m}`;
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const db = getSupabaseAdmin();

  // The last 6 months, ending with the current one
  const [cy, cm] = yearMonth(new Date()).split('-').map(Number);
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(Date.UTC(cy, cm - 1 - (5 - i), 15));
    return { key: yearMonth(d), label: MONTHS[d.getUTCMonth()], full: `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}` };
  });
  const sinceIso = new Date(Date.UTC(cy, cm - 1 - 5, 1) - 2 * 86400000).toISOString();

  const [published, hidden, cats, catPhotos, unread, total, recent] = await Promise.all([
    db.from('portfolio_photos').select('*', { count: 'exact', head: true }).eq('published', true),
    db.from('portfolio_photos').select('*', { count: 'exact', head: true }).eq('published', false),
    db.from('portfolio_categories').select('id, label').eq('active', true).order('sort_order'),
    db.from('portfolio_photos').select('category_id').eq('published', true).limit(5000),
    db.from('booking_requests').select('*', { count: 'exact', head: true }).eq('status', 'unread'),
    db.from('booking_requests').select('*', { count: 'exact', head: true }),
    db.from('booking_requests').select('created_at').gte('created_at', sinceIso).limit(5000),
  ]);

  const failed = [published, hidden, cats, catPhotos, unread, total, recent].find((r) => r.error);
  if (failed?.error) {
    console.error('overview failed:', failed.error.message);
    return NextResponse.json({ ok: false, error: 'Could not load the overview.' }, { status: 500 });
  }

  // Photos per category
  const perCat = new Map<string, number>();
  for (const p of catPhotos.data ?? []) perCat.set(p.category_id, (perCat.get(p.category_id) ?? 0) + 1);
  const byCategory = (cats.data ?? [])
    .map((c) => ({ name: c.label, value: perCat.get(c.id) ?? 0 }))
    .filter((c) => c.value > 0)
    .sort((a, b) => b.value - a.value);

  // Booking requests per month
  const perMonth = new Map<string, number>();
  for (const r of recent.data ?? []) {
    const k = yearMonth(new Date(r.created_at));
    perMonth.set(k, (perMonth.get(k) ?? 0) + 1);
  }
  const monthly = months.map((m) => ({ month: m.label, full: m.full, bookings: perMonth.get(m.key) ?? 0 }));

  return NextResponse.json({
    ok: true,
    photosPublished: published.count ?? 0,
    photosHidden: hidden.count ?? 0,
    categoriesActive: (cats.data ?? []).length,
    categoriesWithPhotos: byCategory.length,
    bookingsTotal: total.count ?? 0,
    bookingsUnread: unread.count ?? 0,
    bookingsThisMonth: monthly[monthly.length - 1].bookings,
    monthly,
    byCategory,
  });
}