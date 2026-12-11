import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";
import { supabase } from "../lib/supabase";

// The values in a returned address, e.g. "toolbooks://?code=abc" or "toolbooks://#access_token=…".
// Supabase may put them after ? or after #, so both are read.
const paramsFrom = (url: string): Record<string, string> => {
  const params: Record<string, string> = {};
  const parts = url.split(/[?#]/).slice(1); // everything after the first ? and/or #
  parts.forEach((part) =>
    part.split("&").forEach((pair) => {
      const [key, value = ""] = pair.split("=");
      if (key) params[decodeURIComponent(key)] = decodeURIComponent(value.replace(/\+/g, " "));
    })
  );
  return params;
};

// What we learn about the person from Facebook.
export type SocialProfile = {
  email: string;
  name: string;
  avatarUri?: string;
};

export type FacebookResult =
  | { ok: true; profile: SocialProfile }
  | { ok: false; reason: "notConfigured" | "canceled" | "noEmail" | "error"; message?: string };

// Log in with Facebook through Supabase:
// 1. Supabase gives us Facebook's login page address
// 2. it opens in a browser window inside the app; the person logs in at Facebook
// 3. Facebook → Supabase → back to the app (toolbooks://…) with the login in the address
// 4. we hand that to Supabase, which remembers the session
export async function signInWithFacebook(): Promise<FacebookResult> {
  if (!supabase) return { ok: false, reason: "notConfigured" };

  try {
    // Where the browser should send the person back to. This exact address must be
    // listed in Supabase → Authentication → URL Configuration → Redirect URLs.
    const redirectTo = makeRedirectUri();
    if (__DEV__) console.log("[Facebook login] redirect URL to allow in Supabase:", redirectTo);

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: { redirectTo, skipBrowserRedirect: true, scopes: "email" }, // we open the browser ourselves
    });
    if (error || !data?.url) return { ok: false, reason: "error", message: error?.message };

    const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
    if (result.type !== "success") return { ok: false, reason: "canceled" }; // closed the window

    const params = paramsFrom(result.url);
    if (params.error) return { ok: false, reason: "error", message: params.error_description ?? params.error };

    // Depending on Supabase's settings the login comes back as tokens or as a one-time code
    const session = params.code
      ? await supabase.auth.exchangeCodeForSession(params.code)
      : params.access_token
        ? await supabase.auth.setSession({ access_token: params.access_token, refresh_token: params.refresh_token ?? "" })
        : null;
    if (!session) return { ok: false, reason: "error" };
    if (session.error || !session.data.user) return { ok: false, reason: "error", message: session.error?.message };

    const user = session.data.user;
    if (!user.email) return { ok: false, reason: "noEmail" }; // the person didn't share their e-mail

    const meta = user.user_metadata ?? {};
    return {
      ok: true,
      profile: {
        email: user.email,
        name: meta.full_name ?? meta.name ?? user.email.split("@")[0],
        avatarUri: meta.avatar_url ?? meta.picture,
      },
    };
  } catch (e) {
    return { ok: false, reason: "error", message: e instanceof Error ? e.message : undefined };
  }
}

// Also log out of Supabase, so the next Facebook login asks again.
export async function signOutOfSupabase() {
  try {
    await supabase?.auth.signOut();
  } catch {
    // offline or not logged in there: nothing to do
  }
}
