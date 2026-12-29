import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/lib/admin-guard';
import { getSupabaseAdmin } from '@/lib/supabase/admin';

export const runtime = 'nodejs';

const schema = z.object({ contentType: z.enum(['image/jpeg', 'image/png', 'image/webp']) });
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' } as const;

// POST -> one-time signed upload URL so the browser can send the image straight to storage
export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Unsupported image type.' }, { status: 400 });
  }

  const path = `${crypto.randomUUID()}.${EXT[parsed.data.contentType]}`;
  const { data, error } = await getSupabaseAdmin().storage.from('portfolio').createSignedUploadUrl(path);
  if (error || !data) {
    console.error('signed upload url failed:', error?.message);
    return NextResponse.json({ ok: false, error: 'Could not start the upload.' }, { status: 500 });
  }
  return NextResponse.json({ ok: true, path, token: data.token });
}