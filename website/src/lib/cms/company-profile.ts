import {readPublished} from './content';
import {normalizeCompanyProfile} from './company-profile-model';
export async function readCompanyProfile(){
 const records=await readPublished('feature','company-profile');
 const rows=Object.values(records).filter(p=>p._workspace_bucket==='Features/company-profile');
 return normalizeCompanyProfile(rows.length===1?rows[0]:undefined);
}
