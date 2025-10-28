// lib/supabaseAdmin.ts
import { createClient } from '@supabase/supabase-js';

// Lấy các biến môi trường
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Kiểm tra xem biến có tồn tại không (để TS không báo lỗi)
if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error("Supabase URL or Service Key is missing in .env.local");
}

// Khởi tạo client với quyền admin (service_role)
// Chỉ dùng client này ở Server (API routes, Server Components)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);