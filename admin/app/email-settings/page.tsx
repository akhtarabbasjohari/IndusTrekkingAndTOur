import { serverSupabase } from '../../lib/supabase-server';
import { redirect } from 'next/navigation';
import EmailSettings from './settings';
export const dynamic='force-dynamic';
export default async function Page(){const s=await serverSupabase();const r=await s.rpc('indus_check_admin');if(r.error||r.data!==true)redirect('/');return <EmailSettings/>;}
