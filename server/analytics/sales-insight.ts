type Sale = { hour: number; productName: string; qty: number; revenue: number };

export function summarizeSales(rows: Sale[]) {
  return {
    totalRevenue: rows.reduce((sum, row) => sum + row.revenue, 0),
    totalQuantity: rows.reduce((sum, row) => sum + row.qty, 0),
  };
}
