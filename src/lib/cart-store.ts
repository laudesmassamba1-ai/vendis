import type { CartItem } from "@/lib/types";

const STORAGE_KEY = "boutique-cart";

let items: CartItem[] = [];
let initialized = false;
const listeners = new Set<() => void>();
const SERVER_SNAPSHOT: CartItem[] = [];

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) items = JSON.parse(raw) as CartItem[];
  } catch {
    // ignore corrupted storage
  }
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore quota / unavailable storage
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function setItems(next: CartItem[]) {
  items = next;
  persist();
  emit();
}

export const cartStore = {
  subscribe(listener: () => void) {
    ensureInitialized();
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        try {
          items = e.newValue ? (JSON.parse(e.newValue) as CartItem[]) : [];
        } catch {
          items = [];
        }
        emit();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },

  getSnapshot(): CartItem[] {
    ensureInitialized();
    return items;
  },

  getServerSnapshot(): CartItem[] {
    return SERVER_SNAPSHOT;
  },

  addItem(item: Omit<CartItem, "quantity">, quantity = 1) {
    const existing = items.find((i) => i.id === item.id);
    if (existing) {
      setItems(
        items.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i,
        ),
      );
    } else {
      setItems([...items, { ...item, quantity }]);
    }
  },

  removeItem(id: number) {
    setItems(items.filter((i) => i.id !== id));
  },

  setQuantity(id: number, quantity: number) {
    setItems(
      quantity <= 0
        ? items.filter((i) => i.id !== id)
        : items.map((i) => (i.id === id ? { ...i, quantity } : i)),
    );
  },

  clear() {
    setItems([]);
  },
};
