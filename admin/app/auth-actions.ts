'use server';
import { redirect } from 'next/navigation';
import { serverSupabase } from '../lib/supabase-server';

export async function signIn(form: FormData) {
  const email = String(form.get('email') ?? '').trim();
  const password = String(form.get('password') ?? '');
  if (!email || !password) redirect('/?error=login');
  const client = await serverSupabase();
  const { error } = await client.auth.signInWithPassword({email,password});
  if (error) redirect('/?error=login');
  const result = await client.rpc('indus_check_admin');
  if (result.error || result.data !== true) {
    await client.auth.signOut({scope:'local'});
    redirect('/?error=denied');
  }
  redirect('/');
}

export async function signOut() {
  const client = await serverSupabase();
  const {error} = await client.auth.signOut({scope:'local'});
  if (error) redirect('/?error=logout');
  redirect('/');
}
