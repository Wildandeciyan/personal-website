import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** Pastikan pemanggil adalah admin; kalau tidak, arahkan ke halaman login. */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  if (!user || (adminEmail && user.email?.toLowerCase() !== adminEmail)) redirect("/admin/login");
  return { supabase, user };
}
