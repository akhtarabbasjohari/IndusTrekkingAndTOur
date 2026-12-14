import {serverSupabase} from '../../../lib/supabase-server';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'};
export async function GET(req:Request){
 const id=new URL(req.url).searchParams.get('id')||'';if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id))return new Response(null,{status:400,headers});
 try{const s=await serverSupabase();const {data:{user},error}=await s.auth.getUser();if(error||!user)return new Response(null,{status:403,headers});
  const check=await s.rpc('indus_check_admin');if(check.error||check.data!==true)return new Response(null,{status:403,headers});
  const r=await s.rpc('indus_guest_review_photo_read',{p_id:id});if(r.error||typeof r.data!=='string'||r.data.length>131072)return new Response(null,{status:404,headers});
  const b=Buffer.from(r.data,'base64');if(b.length<16||b.length>98304||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP'||b.readUInt32LE(4)+8!==b.length)return new Response(null,{status:404,headers});
  return new Response(new Uint8Array(b),{headers:{...headers,'Content-Type':'image/webp'}});
 }catch{return new Response(null,{status:502,headers});}
}
