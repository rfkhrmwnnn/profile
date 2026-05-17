export type SaleRow = { hour: number; productName: string; qty: number; revenue: number };

export function summarizeSales(rows: SaleRow[]) {
  const byProduct = new Map<string, number>();
  const byHour = new Map<number, number>();

  for (const row of rows) {
    byProduct.set(row.productName, (byProduct.get(row.productName) || 0) + row.qty);
    byHour.set(row.hour, (byHour.get(row.hour) || 0) + row.revenue);
  }

  const topProduct = [...byProduct.entries()].sort((a, b) => b[1] - a[1])[0];
  const peakHour = [...byHour.entries()].sort((a, b) => b[1] - a[1])[0];

  return {
    topProduct: topProduct?.[0] || "-",
    topProductQty: topProduct?.[1] || 0,
    peakHour: peakHour?.[0] ?? 0,
    peakRevenue: peakHour?.[1] || 0,
    autoSummary: `Produk terlaris ${topProduct?.[0] || "-"}, jam ramai ${String(
      peakHour?.[0] ?? 0,
    ).padStart(2, "0")}:00.`,
  };
}
