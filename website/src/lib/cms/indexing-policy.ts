// Explicit deployment approval; never enable localhost or temporary domains by default.
export function approvedOrigin(site:string|undefined,approved:string|undefined):URL|undefined {
 if(!site||!approved)return;
 try{const s=new URL(site),a=new URL(approved);if(s.protocol!=='https:'||s.origin!==a.origin||s.pathname!=='/'||a.pathname!=='/'||s.search||a.search||s.hash||a.hash||s.username||s.password||a.username||a.password||['localhost','127.0.0.1','[::1]'].includes(s.hostname)||!s.hostname.includes('.'))return;return s;}catch{}
}
export function crawlingAllowed(site:string|undefined,approved:string|undefined,published:unknown):boolean{return !!approvedOrigin(site,approved)&&published===true;}
