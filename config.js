// Public Supabase settings for the audit site (publishable key is safe in the browser; access is limited by RLS policies).
// Requests go through this site's /sb proxy (see _redirects) because some networks block *.supabase.co.
window.AUDIT_CONFIG = {
  supabaseUrl: location.origin + '/sb',
  supabaseDirectUrl: 'https://vseosfzshbjjlnzeaegu.supabase.co',
  supabaseAnonKey: 'sb_publishable_kWkqFCsC2PokKI8Aq4VHgw_Y7TBTh3f',
  env: 'live',
  requireLogin: false,   // set to true after the login emails are set up and tested
};
