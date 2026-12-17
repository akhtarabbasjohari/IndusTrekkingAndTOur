export const countries = (()=>{const names=new Intl.DisplayNames(['en'],{type:'region',fallback:'none'});const codes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');return codes.map(c=>names.of(c)||c).sort((a,b)=>a.localeCompare(b));})();
export function validateTrip(input:unknown,mode:unknown):string {
 if(!input||typeof input!=='object'||!['planner','quote','availability'].includes(String(mode)))return 'Invalid enquiry type.';
 const f=input as Record<string,unknown>;
 for(const k of ['firstName','lastName','email','preference','activity','destination','departure','travelers','country','phone','days','budget','currency','experience','accommodation','hotelSingle','tentSingle','needs'])if(f[k]!==undefined&&(typeof f[k]!=='string'||String(f[k]).length>(k==='needs'?2000:500)))return 'Invalid enquiry field: '+k;
 if(!['Trekking','Expeditions','Climbing','Tours','Custom adventure','Not sure yet'].includes(String(f.activity)))return 'Choose an adventure type.';
const str=(k:string)=>typeof f[k]==='string'?String(f[k]).trim():'';
 for(const k of ['firstName','lastName'])if(!/\p{L}/u.test(str(k))||str(k).length>100)return 'Enter a valid first and last name.';
 if(!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(str('email'))||str('email').length>254)return 'Enter a valid email address.';
 if(!['Either option','Group departure','Private trip','Customized trip'].includes(str('preference')))return 'Choose your trip preference.';
 if(!/^[0-9]+$/.test(str('travelers'))||Number(str('travelers'))<1||Number(str('travelers'))>100)return 'Enter 1–100 travelers.';
 if(mode!=='planner'&&!str('destination'))return 'Adventure is missing.';
 if(mode!=='availability'&&!countries.includes(str('country')))return 'Select your country.';
 const date=str('departure'),today=new Date().toISOString().slice(0,10);if(!date&&f.flexible!==true)return 'Choose a travel date or flexible dates.';
 if(date){const month=mode==='availability';const pattern=month?/^\d{4}-\d{2}$/:/^\d{4}-\d{2}-\d{2}$/;const iso=month?date+'-01':date;const d=new Date(iso+'T00:00:00Z');if(!pattern.test(date)||!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==iso||date<(month?today.slice(0,7):today))return 'Choose a valid future travel date.';}
 if(mode==='quote'&&str('activity')!=='Tours'&&!str('experience'))return 'Select your adventure experience.';
 if(str('phone')&&!/^\+[1-9][0-9]{6,14}$/.test(str('phone').replace(/[ ()-]/g,'')))return 'Enter a phone number with international country code.';
 if(str('days')&&(!/^\d+$/.test(str('days'))||Number(str('days'))<1||Number(str('days'))>120))return 'Enter a duration of 1–120 days or leave it flexible.';
 if(str('budget')&&(!Number.isFinite(Number(str('budget')))||Number(str('budget'))<=0||!['USD','EUR','GBP','PKR','AED'].includes(str('currency'))))return 'Enter a positive budget and currency.';
 if(str('needs').length>2000)return 'Additional requirements must be at most 2000 characters.';
 if(f.consent!==true)return 'Please agree to the enquiry consent.';return '';
}
