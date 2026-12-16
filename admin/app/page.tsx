import Workspace from '../components/Workspace';
import { serverSupabase } from '../lib/supabase-server';
import { signIn, signOut } from './auth-actions';
export const dynamic = 'force-dynamic';

export default async function Page({searchParams}: {searchParams: Promise<{error?: string}>}) {
  const params = await searchParams;
  const supabase = await serverSupabase();
  // Session presence is only a UI hint, not proof of identity. The authenticated RPC
  // verifies the signed access token and checks current administrator membership.
  const {data:{session}} = await supabase.auth.getSession();
  const started = performance.now();
  const membership = session ? await supabase.rpc('indus_check_admin') : null;
  console.info(`[INDUS PERF] page membership ${Math.round(performance.now()-started)}ms`);
  if (membership?.data === true && !membership.error) {
    return <Workspace logoutError={params.error === 'logout'}/>;
  }
  const message = membership?.error ? 'Unable to verify admin permissions. Access is blocked.' : session || params.error==='denied' ? 'This account does not have administrator access.' : params.error==='login' ? 'Sign in failed. Check your email and password.' : '';
  return <div style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:20,background:'#102b3d'}}>
    <section style={{width:'100%',maxWidth:440,background:'white',borderRadius:16,padding:32,boxShadow:'0 16px 60px #0003'}}>
      <div style={{display:'flex',alignItems:'center',gap:12,color:'#087e75',fontWeight:750,letterSpacing:1}}><img src="/indus-admin-logo.png" width={64} height={64} alt="Indus Trekking & Tour"/>INDUS TREKKING &amp; TOUR</div>
      <h1 style={{marginTop:12}}>Admin sign in</h1><p>Authorized staff only</p>
      {message && <p role="alert" style={{color:'#b42318'}}>{message}</p>}
      <form action={signIn} style={{display:'grid',gap:12}}>
        <label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="username" required style={{padding:12,border:'1px solid #dce5e8',borderRadius:7,width:'100%'}}/>
        <label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required style={{padding:12,border:'1px solid #dce5e8',borderRadius:7,width:'100%'}}/>
        <button className="primary" type="submit" style={{marginTop:10}}>Sign in</button>
      </form>
      {session && <form action={signOut} style={{marginTop:12}}><button type="submit">Sign out of current account</button></form>}
    </section>
  </div>;
}
