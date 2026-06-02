import { logRequest } from "../../shared/logger";

export interface Env {
  DB: D1Database;
}

export default {
  async scheduled(_event: ScheduledEvent, env: Env, _ctx: ExecutionContext) {
    logRequest("CRON", new URL("https://cron.local/"));
    await env.DB.prepare("SELECT datetime('now') as now").all();
  },
};
