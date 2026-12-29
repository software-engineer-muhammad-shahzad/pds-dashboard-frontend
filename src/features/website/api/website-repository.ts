/**
 * The only place that knows where website content is stored. It currently uses the
 * browser's IndexedDB; replace these functions with API calls when a backend exists.
 */
import type { SectionData } from "../types";

const STORE = "sections";

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("pds-website", 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = action(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error);
  }).finally(() => db.close());
}

/** Returns only the sections that have been changed. */
export async function loadSaved(): Promise<Record<string, SectionData>> {
  const [keys, values] = await Promise.all([
    run("readonly", (store) => store.getAllKeys()),
    run<SectionData[]>("readonly", (store) => store.getAll()),
  ]);
  return Object.fromEntries(keys.map((key, index) => [String(key), values[index]]));
}

export async function saveSection(key: string, data: SectionData): Promise<void> {
  await run("readwrite", (store) => store.put(data, key));
}
