const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export async function GET(req:Request){
 const id=new URL(req.url).searchParams.get('id')||'';if(!uuid.test(id))return new Response(null,{status:400,headers});
 const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY;if(!url||!key)return new Response(null,{status:503,headers});
 try{const auth:Record<string,string>={apikey:key,'Content-Type':'application/json'};if(key.split('.').length===3)auth.Authorization='Bearer '+key;
  const res=await fetch(new URL('/rest/v1/rpc/indus_guest_review_photo_read',url),{method:'POST',headers:auth,body:JSON.stringify({p_id:id}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)});
  if(!res.ok)return new Response(null,{status:res.status>=500?502:404,headers});
  const value=await res.json();if(typeof value!=='string'||value.length>131072)return new Response(null,{status:404,headers});
  const b=Buffer.from(value,'base64');if(b.length<16||b.length>98304||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)return new Response(null,{status:404,headers});
  return new Response(new Uint8Array(b),{headers:{...headers,'Content-Type':'image/webp'}});
 }catch{return new Response(null,{status:502,headers});}
}
