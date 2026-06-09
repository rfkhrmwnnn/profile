import { create } from "zustand";

type CartItem = { id: string; name: string; qty: number; price: number };

type PosState = {
  cart: CartItem[];
  addDummyItem: () => void;
  total: () => number;
};

export const usePosStore = create<PosState>((set, get) => ({
  cart: [],
  addDummyItem: () =>
    set((state) => ({
      cart: [
        ...state.cart,
        { id: crypto.randomUUID(), name: "Kopi Susu", qty: 1, price: 18000 },
      ],
    })),
  total: () => get().cart.reduce((acc, item) => acc + item.qty * item.price, 0),
}));
