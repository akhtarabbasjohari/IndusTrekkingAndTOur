import {isAllowedOrigin} from '../../../lib/request-origin';
import {reviewSubmission} from '../../../lib/guest-review-submission';
import {maxReviewRequestBytes,optimizeReviewPhoto} from '../../../lib/guest-review-photo';
// Process-local cap: avoid unbounded concurrent native image work.
let activePhotoJobs=0;
const maxPhotoJobs=4;
const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(data:object,status=200)=>Response.json(data,{status,headers});
export async function POST(req:Request){
 if(!isAllowedOrigin(req))return reply({error:'Invalid origin.'},403);
 try{
  if(Number(req.headers.get('content-length'))>maxReviewRequestBytes)return reply({error:'Review too large.'},413);
  const reader=req.body?.getReader();if(!reader)return reply({error:'Missing review.'},400);
  const chunks:Uint8Array[]=[];let size=0;
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxReviewRequestBytes){await reader.cancel();return reply({error:'Review too large.'},413);}chunks.push(value);}
  let input:unknown;try{input=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{return reply({error:'Invalid review.'},400);}
  const review=reviewSubmission(input);if(!review)return reply({error:'Check the required fields and consent.'},400);
  if(activePhotoJobs>=maxPhotoJobs)return reply({error:'Photo processing is busy. Please try again shortly.'},503);
  activePhotoJobs++;
  let photo:string|undefined;
  try{photo=await optimizeReviewPhoto((input as Record<string,unknown>).photo);}finally{activePhotoJobs--;}
  if(!photo)return reply({error:'A valid JPG, PNG or WebP profile photo under 5 MB is required.'},400);
  const url=process.env.INDUS_SUPABASE_URL,key=process.env.INDUS_SUPABASE_PUBLISHABLE_KEY,token=process.env.INDUS_EMAIL_SERVICE_TOKEN;
  if(!url||!key||!token)return reply({error:'Review submission is temporarily unavailable.'},503);
  const auth:Record<string,string>={apikey:key,'Content-Type':'application/json'};if(key.split('.').length===3)auth.Authorization='Bearer '+key;
  const result=await fetch(new URL('/rest/v1/rpc/indus_guest_review_submit',url),{method:'POST',headers:auth,body:JSON.stringify({p_token:token,p_review:{...review,photo}}),cache:'no-store',redirect:'error',signal:AbortSignal.timeout(5000)});
  if(!result.ok)return reply({error:'Review submission is temporarily unavailable.'},503);
  const data=await result.json();if(data?.limited===true)return reply({error:'Too many submissions. Please try later.'},429);
  if(data?.duplicate===true)return reply({error:'This review has already been submitted.'},409);
  if(data?.accepted!==true)return reply({error:'Review submission could not be confirmed.'},503);
  return reply({ok:true});
 }catch{return reply({error:'Review submission is temporarily unavailable.'},503);}
}
