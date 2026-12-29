import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// GET -> categories + photos for the admin page
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const db = getSupabaseAdmin();

  const [cats, photos] = await Promise.all([
    db.from('portfolio_categories').select('id, slug, label').eq('active', true).order('sort_order'),
    db
      .from('portfolio_photos')
      .select('id, title, alt_text, image_url, aspect, published, category_id, created_at')
      .order('created_at', { ascending: false })
      .limit(500),
  ]);

  if (cats.error || photos.error) {
    console.error('portfolio list failed:', cats.error?.message ?? photos.error?.message);
    return NextResponse.json({ ok: false, error: 'Could not load photos.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, categories: cats.data, photos: photos.data });
}

const createSchema = z.object({
  categoryId: z.string().uuid(),
  title: z.string().trim().min(1).max(120),
  altText: z.string().trim().max(300).optional(),
  aspect: z.enum(['tall', 'wide', 'square']),
  // Must be a file name we generated: <uuid>.<ext>
  path: z.string().regex(/^[0-9a-f-]{36}\.(jpg|png|webp)$/),
});

// POST -> register an already-uploaded image as a portfolio photo
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Invalid photo details.' }, { status: 400 });
  }
  const d = parsed.data;
  const db = getSupabaseAdmin();
  const { data: pub } = db.storage.from('portfolio').getPublicUrl(d.path);

  const { error } = await db.from('portfolio_photos').insert({
    category_id: d.categoryId,
    title: d.title,
    alt_text: d.altText || null,
    aspect: d.aspect,
    image_url: pub.publicUrl,
    storage_path: d.path,
  });
  if (error) {
    console.error('portfolio insert failed:', error.message);
    return NextResponse.json({ ok: false, error: 'Could not save the photo.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}