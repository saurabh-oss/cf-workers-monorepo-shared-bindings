import { logRequest } from "../../shared/logger";

export interface Env {
  DB: D1Database;
  SESSIONS: KVNamespace;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    logRequest("API", url);

    if (url.pathname === "/api/data") {
      const { results } = await env.DB.prepare(
        "SELECT 'api-worker' as source"
      ).all();

      return new Response(JSON.stringify(results), {
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response("Not found", { status: 404 });
  },
};
