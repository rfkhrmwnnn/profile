"use client";

import { usePosStore } from "@/store/use-pos-store";

export default function PosPage() {
  const { cart, addDummyItem, total } = usePosStore();
  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">POS Engine</h1>
      <p className="text-sm text-slate-600">Scan barcode, diskon item, multi pembayaran, offline-first.</p>
      <button onClick={addDummyItem} className="mt-4 rounded bg-black px-4 py-2 text-white">Tambah Item Dummy</button>
      <ul className="mt-4 space-y-2">
        {cart.map((item) => (
          <li key={item.id} className="rounded border p-3">{item.name} - {item.qty} x {item.price}</li>
        ))}
      </ul>
      <p className="mt-4 font-semibold">Total: Rp {total().toLocaleString("id-ID")}</p>
    </main>
  );
}
