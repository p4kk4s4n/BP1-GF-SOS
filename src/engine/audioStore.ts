export interface PendingAudioRecording {
  id: string;
  createdAt: string;
  durationSeconds: number;
  mimeType: string;
  source: 'neutral_view' | 'decode_view';
  blob: Blob;
}

const DB_NAME = 'steadyground_audio_v1';
const STORE_NAME = 'recordings';

const memoryFallback = new Map<string, PendingAudioRecording>();

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function saveAudioRecording(item: PendingAudioRecording): Promise<void> {
  const db = await openAudioDb();
  if (!db) {
    memoryFallback.set(item.id, item);
    return;
  }
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(item);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      memoryFallback.set(item.id, item);
      resolve();
    };
    tx.onabort = () => {
      db.close();
      reject(new Error('Audio save aborted'));
    };
  });
}

export async function listAudioRecordings(): Promise<PendingAudioRecording[]> {
  const db = await openAudioDb();
  if (!db) {
    return Array.from(memoryFallback.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        db.close();
        const rows = (req.result as PendingAudioRecording[] | undefined) ?? [];
        resolve(rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
      };
      req.onerror = () => {
        db.close();
        resolve(Array.from(memoryFallback.values()));
      };
    } catch {
      db.close();
      resolve(Array.from(memoryFallback.values()));
    }
  });
}

export async function deleteAudioRecording(id: string): Promise<void> {
  memoryFallback.delete(id);
  const db = await openAudioDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to encode audio recording.'));
    reader.readAsDataURL(blob);
  });
}
