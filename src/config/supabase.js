// src/config/supabase.js
const { createClient } = require("@supabase/supabase-js");

// Use environment variables from .env
const supabase = createClient(
  process.env.SUPABASE_URL,      // This will use https://jgyiewwkgrzwirwcattm.supabase.co from .env
  process.env.SUPABASE_ANON_KEY  // This will use sb_publishable_zOHf6_EjWXB4hmD-Udyzcg_SgmLRMjQ from .env
);

module.exports = supabase;
