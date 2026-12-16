'use client';
import { useEffect, useRef } from 'react';
import { signOut } from '../app/auth-actions';
import { mountWorkspace } from '../lib/workspace-engine';
export default function Workspace({ logoutError = false }: { logoutError?: boolean }){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let dispose: (()=>void) | undefined;
  const timer = window.setTimeout(()=>{
    if(root.current) dispose = mountWorkspace(root.current);
  },0);
  return ()=>{ window.clearTimeout(timer); dispose?.(); };
 },[]);
 return <div ref={root} className="min-h-screen"><aside id="sidebar"/><div className="shell"><header><button id="toggle" aria-label="Toggle navigation"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button><button id="a2-back" aria-label="Previous admin page" title="Back" disabled><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg></button><button id="a2-forward" aria-label="Next admin page" title="Forward" disabled><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg></button><span className="crumb" id="crumb"/><span className="pill">CLOUD WORKSPACE</span><button id="backup">Export backup</button><form action={signOut} style={{flexShrink:0,margin:0}}><button type="submit" className="primary" style={{whiteSpace:'nowrap'}}>Log out</button></form></header>{logoutError && <p role="alert" style={{padding:12,color:'#b42318'}}>Logout failed. Please try again.</p>}<main id="main"/></div><div id="toast" role="status"/></div>;
}
