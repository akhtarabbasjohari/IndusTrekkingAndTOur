import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return response;
  const supabase = createServerClient(url,key,{cookies:{
    getAll: () => request.cookies.getAll(),
    setAll: (values) => {
      values.forEach(({name,value}) => request.cookies.set(name,value));
      response = NextResponse.next({ request });
      values.forEach(({name,value,options}) => response.cookies.set(name,value,options));
    },
  }});
  // Refresh session cookies if needed; never use this unverified session for authorization.
  // The page and every protected database operation verify membership with Supabase.
  const started = performance.now();
  await supabase.auth.getSession();
  console.info(`[INDUS PERF] session refresh ${Math.round(performance.now()-started)}ms`);
  response.headers.set('Cache-Control','private, no-store');
  return response;
}
export const config = { matcher: ['/'] };
