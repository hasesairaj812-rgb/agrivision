/* ==========================================================================
   AgriVision — Dedicated Supabase Configuration (Public Browser Client)
   Project: agrivision (isolated from all other projects)
   NOTE: Only the modern PUBLISHABLE key is used here — safe for browser code
   because every table enforces strict Postgres Row Level Security (RLS).
   NEVER put a service_role or secret key in frontend code!
   ========================================================================== */

window.AGRIVISION_SUPABASE = {
  url: 'https://vohyxqzerikcelgwsldc.supabase.co',
  publishableKey: 'sb_publishable_3pfOn7bDG4VC2SMOS4-ODw_xJC0gUlL'
};

window.supabaseClient = null;
if (window.supabase && typeof window.supabase.createClient === 'function') {
  try {
    window.supabaseClient = window.supabase.createClient(
      window.AGRIVISION_SUPABASE.url,
      window.AGRIVISION_SUPABASE.publishableKey,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      }
    );
  } catch (err) {
    console.warn('AgriVision: Supabase client init skipped, using offline fallback.', err);
  }
}
