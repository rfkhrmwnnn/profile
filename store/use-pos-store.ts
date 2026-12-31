import { useState } from "react";

export function usePosStore() {
  const [qty, setQty] = useState(0);
  const price = 5000;
  return {
    cart: qty ? [{ id: "demo", name: "Air Mineral", price, qty }] : [],
    addDummyItem: () => setQty((value) => value + 1),
    total: () => qty * price,
  };
}
