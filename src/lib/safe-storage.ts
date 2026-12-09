import { createJSONStorage, type StateStorage } from "zustand/middleware";

const memoryStore = new Map<string, string>();

const memoryStorage: Storage = {
  get length() {
    return memoryStore.size;
  },
  clear() {
    memoryStore.clear();
  },
  getItem(key: string) {
    return memoryStore.has(key) ? (memoryStore.get(key) ?? null) : null;
  },
  key(index: number) {
    return Array.from(memoryStore.keys())[index] ?? null;
  },
  removeItem(key: string) {
    memoryStore.delete(key);
  },
  setItem(key: string, value: string) {
    memoryStore.set(key, String(value));
  },
};

function resolveNativeLocalStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    const ls = window.localStorage;
    if (!ls) return null;
    const probeKey = "__diapolab_storage_probe__";
    ls.setItem(probeKey, "1");
    ls.removeItem(probeKey);
    return ls;
  } catch {
    return null;
  }
}

/**
 * Safe Storage wrapper that uses window.localStorage when permitted and falls back
 * transparently to an in-memory Storage in third-party iframes or strict privacy browsers
 * where accessing localStorage throws SecurityError or QuotaExceededError.
 */
export function getSafeStorage(): Storage {
  return {
    get length() {
      const ls = resolveNativeLocalStorage();
      if (!ls) return memoryStorage.length;
      try {
        return ls.length;
      } catch {
        return memoryStorage.length;
      }
    },
    clear() {
      memoryStorage.clear();
      const ls = resolveNativeLocalStorage();
      if (!ls) return;
      try {
        ls.clear();
      } catch {
        /* ignore restricted storage */
      }
    },
    getItem(key: string) {
      const ls = resolveNativeLocalStorage();
      if (!ls) return memoryStorage.getItem(key);
      try {
        const val = ls.getItem(key);
        if (val !== null) return val;
      } catch {
        /* ignore restricted storage */
      }
      return memoryStorage.getItem(key);
    },
    key(index: number) {
      const ls = resolveNativeLocalStorage();
      if (!ls) return memoryStorage.key(index);
      try {
        return ls.key(index);
      } catch {
        return memoryStorage.key(index);
      }
    },
    removeItem(key: string) {
      memoryStorage.removeItem(key);
      const ls = resolveNativeLocalStorage();
      if (!ls) return;
      try {
        ls.removeItem(key);
      } catch {
        /* ignore restricted storage */
      }
    },
    setItem(key: string, value: string) {
      const str = String(value);
      memoryStorage.set(key, str);
      const ls = resolveNativeLocalStorage();
      if (!ls) return;
      try {
        ls.setItem(key, str);
      } catch {
        /* storage full or blocked — keep in-memory copy */
      }
    },
  };
}

export function safeLocalGet(key: string): string | null {
  return getSafeStorage().getItem(key);
}

export function safeLocalSet(key: string, value: string): void {
  getSafeStorage().setItem(key, value);
}

export function safeLocalRemove(key: string): void {
  getSafeStorage().removeItem(key);
}

/**
 * Zustand StateStorage that guards against SecurityError/QuotaExceededError and
 * rejects malformed/corrupted JSON entries so hydration never throws.
 */
export const safeJsonStateStorage: StateStorage = {
  getItem: (name) => {
    const raw = safeLocalGet(name);
    if (raw === null) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (typeof parsed !== "object" || parsed === null) return null;
      return raw;
    } catch {
      safeLocalRemove(name);
      return null;
    }
  },
  setItem: (name, value) => {
    safeLocalSet(name, value);
  },
  removeItem: (name) => {
    safeLocalRemove(name);
  },
};

export const safePersistStorage = createJSONStorage(() => safeJsonStateStorage);
