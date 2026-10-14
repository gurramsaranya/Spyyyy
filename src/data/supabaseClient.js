import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Detect if Supabase is actually configured with valid environment variables
export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  supabaseUrl.startsWith('https://') && 
  !supabaseUrl.includes('placeholder')
);

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

if (!isSupabaseConfigured) {
  console.info(
    '%c[Tourist Guide Application - Mode]%c Running in Interactive Demo Mode (localStorage backed). All features including guides, bookings, itineraries, reviews, and messaging are fully interactive.',
    'background: #0d9488; color: white; padding: 2px 6px; border-radius: 4px; font-weight: bold;',
    'color: #0f172a; padding: 2px 4px;'
  );
}
