// ==============================================================================
// ScienceKH — Resilient IndexedDB + Capacitor Preferences Storage Engine
// Stores large offline exam papers, grade/subject packs, and sync outbox items
// without hitting localStorage's ~5MB quota or blocking the main thread.
// ==============================================================================

import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";

const DB_NAME = "sciencekh-offline-db";
const DB_VERSION = 1;

export type OfflineStoreName = "exams" | "packs" | "sync_queue";

const STORES: OfflineStoreName[] = ["exams", "packs", "sync_queue"];

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !("indexedDB" in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const store of STORES) {
          if (!db.objectStoreNames.contains(store)) {
            db.createObjectStore(store);
          }
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        console.warn("[ScienceKH IDB] Failed to open database:", request.error);
        resolve(null);
      };
    } catch (err) {
      console.warn("[ScienceKH IDB] IndexedDB unavailable:", err);
      resolve(null);
    }
  });

  return dbPromise;
}

export async function idbGet<T>(store: OfflineStoreName, key: string): Promise<T | null> {
  const db = await openDatabase();
  if (!db) return null;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, "readonly");
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function idbSet<T>(store: OfflineStoreName, key: string, value: T): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, "readwrite");
      tx.objectStore(store).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function idbDelete(store: OfflineStoreName, key: string): Promise<boolean> {
  const db = await openDatabase();
  if (!db) return false;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, "readwrite");
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function idbGetAllEntries<T>(
  store: OfflineStoreName
): Promise<Array<{ key: string; value: T }>> {
  const db = await openDatabase();
  if (!db) return [];

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(store, "readonly");
      const objStore = tx.objectStore(store);
      const entries: Array<{ key: string; value: T }> = [];
      const req = objStore.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (cursor) {
          entries.push({ key: String(cursor.key), value: cursor.value as T });
          cursor.continue();
        } else {
          resolve(entries);
        }
      };
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  });
}

/**
 * Persist lightweight metadata in Capacitor Preferences on native iOS/Android
 * and localStorage on web for fast synchronous manifest lookups.
 */
export async function saveManifestPreference(key: string, value: unknown): Promise<void> {
  const serialized = JSON.stringify(value);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(key, serialized);
    } catch {}
  }
  if (Capacitor.isNativePlatform()) {
    try {
      await Preferences.set({ key, value: serialized });
    } catch {}
  }
}

export async function readManifestPreference<T>(key: string, fallback: T): Promise<T> {
  if (Capacitor.isNativePlatform()) {
    try {
      const { value } = await Preferences.get({ key });
      if (value) return JSON.parse(value) as T;
    } catch {}
  }
  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) return JSON.parse(raw) as T;
    } catch {}
  }
  return fallback;
}
