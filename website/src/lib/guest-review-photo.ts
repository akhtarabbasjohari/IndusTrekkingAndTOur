import sharp from 'sharp';
export const maxOriginalPhotoBytes=5*1024*1024;
export const maxReviewPhotoBytes=96*1024;
export const maxReviewRequestBytes=Math.ceil(maxOriginalPhotoBytes/3)*4+12000;
export async function optimizeReviewPhoto(value:unknown):Promise<string|undefined>{
 if(typeof value!=='string'||!value.length||value.length>Math.ceil(maxOriginalPhotoBytes/3)*4||value.length%4!==0||!/^[A-Za-z0-9+/]+={0,2}$/.test(value))return;
 try{
  const bytes=Buffer.from(value,'base64');if(!bytes.length||bytes.length>maxOriginalPhotoBytes||bytes.toString('base64')!==value)return;
  const options={limitInputPixels:16_000_000,failOn:'error' as const};
  const meta=await sharp(bytes,options).metadata();if(!meta.format||!['jpeg','png','webp'].includes(meta.format)||!meta.width||!meta.height||(meta.pages??1)>1)return;
  const result=await sharp(bytes,options).rotate().resize(256,256,{fit:'cover',position:'centre'}).webp({quality:78}).toBuffer();
  if(result.length<16||result.length>maxReviewPhotoBytes)return;
  return result.toString('base64');
 }catch{return;}
}
