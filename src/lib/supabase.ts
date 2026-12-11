import "expo-sqlite/localStorage/install"; // gives a `localStorage` that saves on the phone
import { createClient } from "@supabase/supabase-js";

// Read from .env.local (see .env.example). Only the Project URL and the publishable/anon key go here —
// never the service_role key.
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// null until the keys are filled in, so the app still works (with the test users) without Supabase.
export const supabase =
  url && key
    ? createClient(url, key, {
        auth: {
          storage: localStorage, // keeps you logged in between app starts
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false, // phones have no address bar to read a login from
        },
      })
    : null;
