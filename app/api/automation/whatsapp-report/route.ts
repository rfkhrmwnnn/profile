import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    queued: true,
    provider: process.env.WHATSAPP_PROVIDER || "fonnte",
    message: "Laporan harian dan omzet siap dikirim",
  });
}
