import { createClient } from "@supabase/supabase-js";

// Supabase connection details come from Vercel environment variables.
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
export const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

// One shared client in the browser. Keeps the user signed in on this phone.
let client = null;
export function getSupabase() {
  if (!supabaseConfigured) return null;
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    });
  }
  return client;
}
