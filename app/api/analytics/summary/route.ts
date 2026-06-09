import { NextResponse } from "next/server";
import { summarizeSales } from "@/server/analytics/sales-insight";

export async function GET() {
  const mockRows = [
    { hour: 9, productName: "Air Mineral", qty: 20, revenue: 100000 },
    { hour: 12, productName: "Kopi Susu", qty: 14, revenue: 252000 },
    { hour: 12, productName: "Air Mineral", qty: 7, revenue: 35000 },
  ];

  return NextResponse.json(summarizeSales(mockRows));
}
