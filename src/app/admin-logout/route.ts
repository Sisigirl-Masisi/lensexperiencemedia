import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Visit /admin-logout (or link to it) to sign out.
export async function GET(request: Request) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(new URL('/admin-login', request.url));
}