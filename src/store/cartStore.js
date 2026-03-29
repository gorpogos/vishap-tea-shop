import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],

  addItem: (tea) => {
    const { items } = get();
    const existing = items.find((i) => i.id === tea.id);
    if (existing) {
      set({ items: items.map((i) => i.id === tea.id ? { ...i, qty: i.qty + 1 } : i) });
    } else {
      set({ items: [...items, { ...tea, qty: 1 }] });
    }
  },

  removeItem: (id) => {
    set({ items: get().items.filter((i) => i.id !== id) });
  },

  updateQty: (id, qty) => {
    if (qty < 1) return;
    set({ items: get().items.map((i) => i.id === id ? { ...i, qty } : i) });
  },

  clearCart: () => set({ items: [] }),

  get total() {
    return get().items.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  get count() {
    return get().items.reduce((sum, i) => sum + i.qty, 0);
  },
}));
