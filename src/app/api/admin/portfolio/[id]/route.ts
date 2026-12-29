import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

const idSchema = z.string().uuid();
const patchSchema = z
  .object({
    published: z.boolean().optional(),
    title: z.string().trim().min(1).max(120).optional(),
  })
  .refine((v) => v.published !== undefined || v.title !== undefined, { message: 'Nothing to update' });
type Ctx = { params: Promise<{ id: string }> };

// PATCH -> show / hide a photo, and/or rename it
export async function PATCH(request: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const id = idSchema.safeParse((await params).id);
  const body = patchSchema.safeParse(await request.json().catch(() => null));
  if (!id.success || !body.success) {
    return NextResponse.json({ ok: false, error: 'Invalid request.' }, { status: 400 });
  }

  const db = getSupabaseAdmin();
  const update: { published?: boolean; title?: string; alt_text?: string } = {};
  if (body.data.published !== undefined) update.published = body.data.published;

  if (body.data.title !== undefined) {
    update.title = body.data.title;
    // Keep the accessibility text in step with the new title.
    const { data: photo } = await db
      .from('portfolio_photos')
      .select('category_id')
      .eq('id', id.data)
      .maybeSingle();
    if (photo) {
      const { data: cat } = await db
        .from('portfolio_categories')
        .select('label')
        .eq('id', photo.category_id)
        .maybeSingle();
      update.alt_text = `${cat?.label ?? 'Portfolio'} photography - ${body.data.title}`.slice(0, 300);
    }
  }

  const { error } = await db.from('portfolio_photos').update(update).eq('id', id.data);
  if (error) {
    console.error('portfolio update failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not update.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}

// DELETE -> remove the row and its stored image
export async function DELETE(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const id = idSchema.safeParse((await params).id);
  if (!id.success) return NextResponse.json({ ok: false, error: 'Invalid id' }, { status: 400 });

  const db = getSupabaseAdmin();
  const { data: row } = await db.from('portfolio_photos').select('storage_path').eq('id', id.data).maybeSingle();

  const { error } = await db.from('portfolio_photos').delete().eq('id', id.data);
  if (error) {
    console.error('portfolio delete failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not delete.' }, { status: 500 });
  }
  if (row?.storage_path) await db.storage.from('portfolio').remove([row.storage_path]);
  return NextResponse.json({ ok: true });
}