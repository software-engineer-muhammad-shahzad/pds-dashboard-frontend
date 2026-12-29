/**
 * The only place that knows where content is stored. It currently uses the
 * browser's IndexedDB; replace these functions with API calls when a backend exists.
 */
import type { Content, ContentInput } from "../types";

const DB_NAME = "pds-admin";
const STORE = "contents";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(
  mode: IDBTransactionMode,
  action: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error);
  }).finally(() => db.close());
}

export async function listContents(): Promise<Content[]> {
  const items = await run<Content[]>("readonly", (store) => store.getAll());
  return items.sort((a, b) => b.createdAt - a.createdAt);
}

export async function createContent(input: ContentInput): Promise<void> {
  const now = Date.now();
  const content: Content = { ...input, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
  await run("readwrite", (store) => store.add(content));
}

export async function updateContent(existing: Content, input: ContentInput): Promise<void> {
  const content: Content = { ...existing, ...input, updatedAt: Date.now() };
  await run("readwrite", (store) => store.put(content));
}

export async function deleteContent(id: string): Promise<void> {
  await run("readwrite", (store) => store.delete(id));
}
