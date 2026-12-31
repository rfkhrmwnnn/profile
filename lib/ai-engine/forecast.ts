type Stock = {
  currentStock: number;
  leadTimeDays: number;
  dailySalesHistory: number[];
};

export function predictStock({
  currentStock,
  leadTimeDays,
  dailySalesHistory,
}: Stock) {
  const average =
    dailySalesHistory.reduce((sum, qty) => sum + qty, 0) /
    (dailySalesHistory.length || 1);
  return {
    movingAverage: Number(average.toFixed(2)),
    stockoutDays: average ? Math.ceil(currentStock / average) : "—",
    recommendation:
      currentStock <= average * leadTimeDays
        ? "Pesan stok kembali"
        : "Pantau stok",
  };
}
