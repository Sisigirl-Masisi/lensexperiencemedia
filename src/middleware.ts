import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { isAdminEmail } from '@/lib/admin';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (list) => {
          list.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  // getUser() verifies the session with Supabase (do not use getSession() here).
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isApi = request.nextUrl.pathname.startsWith('/api/admin');

  if (!user) {
    if (isApi) return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    const url = request.nextUrl.clone();
    url.pathname = '/admin-login';
    url.search = '';
    return NextResponse.redirect(url);
  }

  if (!isAdminEmail(user.email)) {
    if (isApi) return NextResponse.json({ ok: false, error: 'Forbidden' }, { status: 403 });
    const url = request.nextUrl.clone();
    url.pathname = '/admin-login';
    url.search = '?error=not-allowed';
    return NextResponse.redirect(url);
  }

  return response;
}

// Only runs on the dashboard and admin API. The public site is untouched.
export const config = {
  matcher: ['/admin-dashboard/:path*', '/api/admin/:path*'],
};