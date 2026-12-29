import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

const idSchema = z.string().uuid();

type Ctx = { params: Promise<{ id: string }> };

// PATCH -> mark as read
export async function PATCH(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const id = idSchema.safeParse((await params).id);
  if (!id.success) return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });

  const { error } = await getSupabaseAdmin()
    .from('booking_requests')
    .update({ status: 'read' })
    .eq('id', id.data);

  if (error) {
    console.error('admin mark-read failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not update.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

// DELETE -> permanently remove
export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const id = idSchema.safeParse((await params).id);
  if (!id.success) return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });

  const { error } = await getSupabaseAdmin().from('booking_requests').delete().eq('id', id.data);

  if (error) {
    console.error('admin delete failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not delete.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}