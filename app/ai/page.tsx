import { predictStock } from "@/lib/ai-engine/forecast";

export default function AiPage() {
  const result = predictStock({ currentStock: 80, leadTimeDays: 3, dailySalesHistory: [7, 9, 8, 10, 11, 8, 9] });

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold">AI Center</h1>
      <p className="mt-2">Moving Average: {result.movingAverage}/hari</p>
      <p>Estimasi stok habis: {result.stockoutDays} hari</p>
      <p>Rekomendasi: {result.recommendation}</p>
    </main>
  );
}
