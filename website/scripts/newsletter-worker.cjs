'use strict';
const secret=process.env.INDUS_EMAIL_SERVICE_TOKEN||'';
if(!/^[a-fA-F0-9]{64}$/.test(secret))throw Error('Missing email service token');
const origin=new URL(process.env.INDUS_SITE_URL||'');
if(origin.protocol!=='https:'||origin.origin!==new URL(process.env.INDUS_INDEXING_ORIGIN||'').origin||origin.username||origin.password||origin.pathname!=='/'||origin.search||origin.hash||!origin.hostname.includes('.')||origin.hostname==='127.0.0.1')throw Error('Approved public HTTPS website required');
const url=new URL('/api/newsletter-worker',origin);
async function tick(){try{const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer '+secret},redirect:'error',signal:AbortSignal.timeout(90000)});if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();console.log(new Date().toISOString(),data.state);}catch(e){console.error(new Date().toISOString(),'Worker check failed:',e.message);}finally{setTimeout(tick,65000);}}
tick();
