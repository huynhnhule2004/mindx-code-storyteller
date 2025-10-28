// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Lấy các biến môi trường CÔNG KHAI
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL or Anon Key is missing in .env.local");
}

// Đây là client an toàn, có thể dùng ở frontend
export const supabase = createClient(supabaseUrl, supabaseAnonKey);