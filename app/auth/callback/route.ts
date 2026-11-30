import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  let next = req.nextUrl.searchParams.get('next') || '/dashboard';
  if (!next.startsWith('/') || next.startsWith('//')) next = '/dashboard';
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // a new account (short sign-up or Google) has a name and e-mail only: ask for the rest once, then carry on
      const { data: p } = await supabase.from('profiles').select('phone, full_name').eq('id', data.user.id).maybeSingle();
      if (!p?.phone && !next.startsWith('/welcome')) return NextResponse.redirect(new URL(`/welcome?next=${encodeURIComponent(next)}`, req.url));
      return NextResponse.redirect(new URL(next, req.url));
    }
  }
  return NextResponse.redirect(new URL('/login?error=1', req.url));
}
