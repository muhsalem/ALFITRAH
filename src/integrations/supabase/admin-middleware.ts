import { createMiddleware } from "@tanstack/react-start";
import { requireSupabaseAuth } from "./auth-middleware";

type Role = "admin" | "translator";

async function userHasAnyRole(userId: string, roles: Role[]): Promise<boolean> {
  const { supabaseAdmin } = await import("./client.server");
  const { data, error } = await (supabaseAdmin as any)
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .in("role", roles)
    .limit(1);
  if (error) {
    console.error("[auth] role lookup failed", error.message);
    return false;
  }
  return (data ?? []).length > 0;
}

/** Authenticated caller holding the `admin` role. Use on every admin-only server fn. */
export const requireAdmin = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    if (!(await userHasAnyRole(context.userId, ["admin"]))) {
      throw new Error("Forbidden: admin role required");
    }
    return next();
  });

/** Authenticated caller holding `admin` or `translator` (editorial tooling). */
export const requireEditor = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ next, context }) => {
    if (!(await userHasAnyRole(context.userId, ["admin", "translator"]))) {
      throw new Error("Forbidden: editor role required");
    }
    return next();
  });
