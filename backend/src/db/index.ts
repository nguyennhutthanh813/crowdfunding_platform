import { env, isPostgresConfigured } from "../config/env.js";
import { PostgresDbClient, SqliteDbClient, type DbClient } from "./helpers.js";
import { openSqliteDatabase } from "./open.js";
import { runScheduler } from "../services/scheduler.js";

const g = globalThis as unknown as { __fundvietBackendDb?: DbClient; __fundvietBackendTick?: number };

// Lấy kết nối DB dùng chung (chạy Supabase PostgreSQL qua DATABASE_URL; khi chạy test tự động thì dùng SQLite tạm).
export function getDb(): DbClient {
  if (!g.__fundvietBackendDb) {
    if (process.env.FUNDVIET_TEST_SQLITE === "1" && process.env.FUNDVIET_DB_FILE) {
      const raw = openSqliteDatabase(process.env.FUNDVIET_DB_FILE);
      g.__fundvietBackendDb = new SqliteDbClient(raw);
    } else if (isPostgresConfigured()) {
      g.__fundvietBackendDb = new PostgresDbClient(env.databaseUrl);
    } else {
      throw new Error(
        "Thiếu biến môi trường DATABASE_URL (Supabase PostgreSQL). Hệ thống đã bỏ SQLite tạm và yêu cầu kết nối trực tiếp tới Supabase PostgreSQL.",
      );
    }
  }
  maybeTick(g.__fundvietBackendDb);
  return g.__fundvietBackendDb;
}

function maybeTick(db: DbClient) {
  if (process.env.FUNDVIET_AUTO_SCHEDULER === "0") return;
  const now = Date.now();
  if (g.__fundvietBackendTick && now - g.__fundvietBackendTick < 60_000) return;
  g.__fundvietBackendTick = now;
  void runScheduler(db, { source: "AUTO" })
    .catch((e) => {
      console.error("[scheduler]", e);
    })
    .then(() => import("../services/email-outbox.js"))
    .then((m) => m?.flushEmailOutbox(db))
    .catch((e) => console.error("[email-outbox]", e));
}
