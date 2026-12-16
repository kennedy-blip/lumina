import { db } from "./db";
import type { EntityType, SyncAction, SyncOperation } from "@/types";
import { createId } from "@/utils/id";
import { nowISO } from "@/utils/date";

export async function enqueueSync(
  entity: EntityType,
  entityId: string,
  action: SyncAction,
  payload: unknown
): Promise<SyncOperation> {
  const op: SyncOperation = {
    id: createId("sync"),
    userId: "user-demo",
    entity,
    entityId,
    action,
    payload,
    status: "pending",
    attempts: 0,
    lastError: null,
    createdAt: nowISO(),
  };
  await db.syncQueue.put(op);
  return op;
}

export async function flushSyncQueue(): Promise<{ synced: number; failed: number }> {
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return { synced: 0, failed: 0 };
  }

  const pending = await db.syncQueue.where("status").equals("pending").toArray();
  if (pending.length === 0) return { synced: 0, failed: 0 };

  const syncEndpoint = process.env.NEXT_PUBLIC_SYNC_ENDPOINT;
  let synced = 0;
  let failed = 0;

  for (const op of pending) {
    try {
      if (syncEndpoint) {
        const res = await fetch(syncEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(op),
        });
        if (!res.ok) throw new Error(`Sync HTTP ${res.status}`);
      }
      await db.syncQueue.update(op.id, { status: "synced" });
      synced += 1;
    } catch (err) {
      await db.syncQueue.update(op.id, {
        status: op.attempts >= 3 ? "failed" : "pending",
        attempts: op.attempts + 1,
        lastError: err instanceof Error ? err.message : "Sync failed",
      });
      failed += 1;
    }
  }

  return { synced, failed };
}

export async function getPendingSyncCount(): Promise<number> {
  return db.syncQueue.where("status").equals("pending").count();
}
