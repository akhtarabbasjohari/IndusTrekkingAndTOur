// Shared public-form validation. Submissions remain private until approved by an administrator.
export function reviewSubmission(input:unknown){
 if(!input||typeof input!=='object'||Array.isArray(input))return;
 const p=input as Record<string,unknown>;
 const clean=(v:unknown,max:number,min=0)=>typeof v==='string'&&v.trim().length>=min&&v.trim().length<=max?v.trim():undefined;
 const name=clean(p.name,120,2),country=clean(p.country,100,2),description=clean(p.description,2000,20),adventure=clean(p.adventure??'',160);
 if(!name||!country||!description||adventure===undefined||typeof p.rating!=='number'||!Number.isInteger(p.rating)||p.rating<1||p.rating>5||p.consent!==true||p.website!=='')return;
 if(/[\r\n]/.test(name+country+adventure))return;
 return {name,country,description,adventure,rating:p.rating,consent:true};
}
