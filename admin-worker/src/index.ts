import { logRequest } from "../../shared/logger";

export interface Env {
  DB: D1Database;
  SESSIONS: KVNamespace;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    logRequest("ADMIN", url);

    if (url.pathname === "/admin/health") {
      const kvCheck = await env.SESSIONS.get("health-check");
      return new Response(
        JSON.stringify({ ok: true, kv: kvCheck ?? "missing" }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    return new Response("Not found", { status: 404 });
  },
};
