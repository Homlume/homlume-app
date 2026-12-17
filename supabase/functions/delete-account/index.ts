// Supabase Edge Function: permanently deletes the signed-in person's account.
// Deleting the auth user also deletes their profile and lesson progress
// (the tables use "on delete cascade").
//
// Deploy with:  supabase functions deploy delete-account
// It uses the project's secret key, which Supabase provides to Edge Functions
// automatically. The key never goes into the app.
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST')
    return new Response('Method not allowed', { status: 405, headers: cors });

  const url = Deno.env.get('SUPABASE_URL')!;
  const secret = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (!token) return new Response('Not signed in', { status: 401, headers: cors });

  const admin = createClient(url, secret, { auth: { persistSession: false } });

  // Work out who is asking from their own login token: a person can only delete themselves.
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return new Response('Not signed in', { status: 401, headers: cors });

  const { error: deleteError } = await admin.auth.admin.deleteUser(data.user.id);
  if (deleteError) {
    console.error('delete-account failed', deleteError.message);
    return new Response('Could not delete account', { status: 500, headers: cors });
  }
  return new Response(JSON.stringify({ deleted: true }), {
    headers: { ...cors, 'Content-Type': 'application/json' },
  });
});
