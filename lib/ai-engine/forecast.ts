export type ForecastInput = {
  currentStock: number;
  leadTimeDays: number;
  dailySalesHistory: number[];
};

export type ForecastOutput = {
  movingAverage: number;
  stockoutDays: number;
  reorderQty: number;
  recommendation: string;
};

const round = (n: number, digit = 2) => Number(n.toFixed(digit));

export function movingAverage(data: number[], period = 7): number {
  const sample = data.slice(-period);
  const total = sample.reduce((sum, n) => sum + n, 0);
  return sample.length === 0 ? 0 : total / sample.length;
}

export function predictStock(input: ForecastInput): ForecastOutput {
  const avg = movingAverage(input.dailySalesHistory);
  const safeAvg = avg <= 0 ? 0.1 : avg;
  const stockoutDays = input.currentStock / safeAvg;
  const reorderQty = safeAvg * (input.leadTimeDays + 7);

  return {
    movingAverage: round(avg, 3),
    stockoutDays: round(stockoutDays, 1),
    reorderQty: Math.ceil(reorderQty),
    recommendation: `Beli ulang ${Math.ceil(reorderQty)} pcs dalam ${Math.max(
      1,
      Math.floor(stockoutDays - input.leadTimeDays),
    )} hari`,
  };
}
