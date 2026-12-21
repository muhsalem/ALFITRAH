import { createMiddleware } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type RoleClient = {
  rpc: (fn: string, args: Record<string, unknown>) => PromiseLike<{ data: unknown }>;
};

/** True when the signed-in caller holds one of the roles; asked with the caller's own session. */
async function holdsAnyRole(supabase: unknown, userId: string, roles: readonly string[]) {
  const client = supabase as RoleClient;
  const answers = await Promise.all(
    roles.map((role) => client.rpc("has_role", { _user_id: userId, _role: role })),
  );
  return answers.some((a) => a.data === true);
}

/** Server functions behind this run only for signed-in administrators. */
export const requireAdmin = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    if (!(await holdsAnyRole(context.supabase, context.userId, ["admin"]))) {
      throw new Error("Forbidden: admin role required");
    }
    return next();
  });

/** Server functions behind this run only for administrators and translators. */
export const requireEditor = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    if (!(await holdsAnyRole(context.supabase, context.userId, ["admin", "translator"]))) {
      throw new Error("Forbidden: editor role required");
    }
    return next();
  });
