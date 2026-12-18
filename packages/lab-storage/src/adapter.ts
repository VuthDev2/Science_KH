// ==============================================================================
// @sciencekh/lab-storage — Platform Storage Adapter Interface
// Supports localStorage (Web / Capacitor) and in-memory (tests),
// designed so account sync can be plugged in later without changing callers.
// ==============================================================================

export interface LabStorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class MemoryStorageAdapter implements LabStorageAdapter {
  private map = new Map<string, string>();

  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }

  removeItem(key: string): void {
    this.map.delete(key);
  }
}

export class WebLocalStorageAdapter implements LabStorageAdapter {
  private fallback = new MemoryStorageAdapter();

  getItem(key: string): string | null {
    if (typeof window === "undefined") return this.fallback.getItem(key);
    try {
      return window.localStorage.getItem(key);
    } catch {
      return this.fallback.getItem(key);
    }
  }

  setItem(key: string, value: string): void {
    if (typeof window === "undefined") {
      this.fallback.setItem(key, value);
      return;
    }
    try {
      window.localStorage.setItem(key, value);
    } catch {
      this.fallback.setItem(key, value);
    }
  }

  removeItem(key: string): void {
    if (typeof window === "undefined") {
      this.fallback.removeItem(key);
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch {
      this.fallback.removeItem(key);
    }
  }
}
