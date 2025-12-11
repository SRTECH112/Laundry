import { createClient } from "@supabase/supabase-js";
import { env } from "./env";

const { supabaseUrl, supabaseAnonKey, supabaseServiceKey } = env;

export const getSupabaseClient = (useServiceRole = false) => {
  if (!supabaseUrl || (!supabaseAnonKey && !supabaseServiceKey)) {
    return null;
  }

  const client = createClient(
    supabaseUrl,
    useServiceRole && supabaseServiceKey ? supabaseServiceKey : supabaseAnonKey || ""
  );

  return client;
};
