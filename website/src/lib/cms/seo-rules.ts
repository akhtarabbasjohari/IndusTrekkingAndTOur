// Shared SEO rules: never accept an external canonical or an unsafe URL.
export function canonicalPath(value:unknown, origin:URL|undefined):string|undefined {
 if(typeof value!=='string'||!value||/[\\\s\u0000-\u001f]/.test(value)||value.startsWith('//'))return;
 try{const base=origin??new URL('http://localhost:3000');const url=new URL(value,base);if((!value.startsWith('/')&&!origin)||url.origin!==base.origin||url.username||url.password||url.search||url.hash||!/^\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]*$/.test(url.pathname))return;return url.pathname.replace(/\/$/,'')||'/';}catch{}
}
export function defaultPath(key:string):string|undefined {if(key.startsWith('seo/page/'))return '/'+key.slice(9);if(key.startsWith('journal/'))return '/blogs/'+key.slice(8);if(key.startsWith('/'))return key;}
export function chosenCanonical(p:Record<string,unknown>,fallback:string|undefined,origin:URL|undefined):string|undefined{return (p.canonicalAuto===false?canonicalPath(p.canonical,origin):undefined)??canonicalPath(fallback,origin);}
