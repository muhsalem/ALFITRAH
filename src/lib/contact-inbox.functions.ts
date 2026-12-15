import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type ContactMessage = {
  id: string;
  name: string;
  email: string | null;
  message: string;
  lang: string;
  created_at: string;
};

/** Newest visitor messages. Admin only: the table is deny-all for everyone else. */
export const listContactMessages = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ messages: ContactMessage[]; total: number }> => {
    const client = context.supabase as unknown as {
      rpc: (fn: string, args: Record<string, unknown>) => Promise<{ data: unknown }>;
    };
    const admin = await client.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (admin.data !== true) throw new Error("Forbidden: admin role required");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error, count } = await supabaseAdmin
      .from("contact_messages")
      .select("id,name,email,message,lang,created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .order("id")
      .limit(200);
    if (error) {
      console.error("[contact-inbox] read failed", error);
      throw new Error("Failed to load messages");
    }
    return { messages: data ?? [], total: count ?? 0 };
  });
