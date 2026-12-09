import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://hddfhijqhzpzzriggoej.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhkZGZoaWpxaHpwenpyaWdnb2VqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3OTcxMTYsImV4cCI6MjExMjM3MzExNn0.iQt8RcF5ck2zhOUHjDAcU5PDn7K2R50MBAa6NunsNLM';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
