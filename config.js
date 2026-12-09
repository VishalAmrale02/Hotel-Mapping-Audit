// Public Supabase settings for the audit site (publishable key is safe in the browser; access is limited by RLS policies).
// Requests go through this site's /sb proxy (see _redirects) because some networks block *.supabase.co.
window.AUDIT_CONFIG = {
  supabaseUrl: location.origin + '/sb',
  supabaseDirectUrl: 'https://vseosfzshbjjlnzeaegu.supabase.co',
  supabaseAnonKey: 'sb_publishable_kWkqFCsC2PokKI8Aq4VHgw_Y7TBTh3f',
  env: 'live',
  emailDomain: 'vervotech.com',   // only this email domain can be invited and is listed in Users & access
  requireLogin: true,    // everyone must sign in (login page first)
};
