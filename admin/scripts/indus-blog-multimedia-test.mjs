import assert from 'node:assert/strict';
import * as admin from '../lib/blog-content-blocks.mjs';
import * as web from '../../website/src/lib/cms/blog-content-blocks.mjs';
import fs from 'node:fs';
assert.equal(fs.readFileSync(new URL('../lib/blog-content-blocks.mjs',import.meta.url),'utf8'),fs.readFileSync(new URL('../../website/src/lib/cms/blog-content-blocks.mjs',import.meta.url),'utf8'));
const image={type:'image',src:'/images/trip.webp',alt:'Karakoram',caption:'Mountain view'};
const video={type:'video',url:'https://youtu.be/abcdefghijk',title:'Trek'};
const text={type:'paragraph',text:'Reviewed paragraph '.repeat(10)};
const legacy=[{heading:'Route',paragraphs:[text.text]}];
assert.deepEqual(admin.normalizeBlogSections(legacy),legacy);
for(const blocks of [[text],[text,image],[text,video],[text,image,video,image,{...video,url:'https://vimeo.com/123456789'}],[text,{type:'gallery',images:[image,image]}],[text,{type:'table',rows:'A|B\n1|2'},{type:'list',items:'One\nTwo'}]]){
 const source=[{heading:'Route',paragraphs:[text.text],blocks}];const before=JSON.stringify(source);
 const a=admin.normalizeBlogSections(source),w=web.normalizeBlogSections(source);
 assert.ok(a);assert.deepEqual(a,w);assert.equal(a[0].blocks.length,blocks.length);assert.equal(JSON.stringify(source),before);
}
for(const url of ['javascript:alert(1)','https://youtube.com.evil.com/watch?v=abcdefghijk','https://youtube.com@evil.com/watch?v=abcdefghijk','http://youtu.be/abcdefghijk','https://vimeo.com/123456/aabbcc']){
 assert.equal(admin.videoSource(url),undefined);
}
assert.equal(admin.videoSource('https://www.youtube.com/shorts/abcdefghijk').provider,'youtube');
assert.equal(admin.normalizeBlogBlock({...image,src:'https://evil.com/a.webp'}),undefined);
assert.equal(admin.normalizeBlogBlock({...image,alt:''}),undefined);
assert.equal(admin.normalizeBlogBlock({type:'link',href:'//evil.com',text:'bad'}),undefined);
const cloud={...image,src:'/api/media?path=12345678-1234-1234-1234-123456789abc.webp'};
assert.ok(admin.normalizeBlogBlock(cloud,s=>s.replace('/api/media','/api/public-media')).src.includes('public-media'));
assert.ok(admin.validateBlogMedia([{heading:'Route',paragraphs:[text.text],blocks:[text,{...video,url:'javascript:alert(1)'}]}]));
const {validateArticlePublish}=await import('../lib/cms-editor-contract.js');
const article={slug:'fixture',title:'Test',author:'Editor',category:'Trekking',destination:'Karakoram',excerpt:'Test article',image:'/images/trip.webp',publishedAt:'2026-01-01',status:'published',sections:[{heading:'Route',paragraphs:[text.text],blocks:[text,image,video]}]};
assert.equal(validateArticlePublish(article),undefined);
assert.ok(validateArticlePublish({...article,sections:[{heading:'Route',paragraphs:[text.text],blocks:[text,{...video,url:'https://evil.com/123'}]}]}));
assert.ok(validateArticlePublish({...article,sections:[{heading:'Route',paragraphs:['stale'],blocks:[text,image]}]}));
console.log('PASS: legacy, ordered mixed media, single/multiple images and videos, gallery, table, URL safety, media refs and admin/website parity');
