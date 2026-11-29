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
 return <div ref={root} className="min-h-screen"><aside id="sidebar"/><div className="shell"><header><button id="toggle" aria-label="Toggle navigation">☰</button><span className="crumb" id="crumb"/><span className="pill">CLOUD WORKSPACE</span><button id="backup">Export backup</button><form action={signOut} style={{flexShrink:0,margin:0}}><button type="submit" className="primary" style={{whiteSpace:'nowrap'}}>Log out</button></form></header>{logoutError && <p role="alert" style={{padding:12,color:'#b42318'}}>Logout failed. Please try again.</p>}<main id="main"/></div><div id="toast" role="status"/></div>;
}
