# POS SaaS API Docs

## GET /api/analytics/summary
Menghasilkan insight penjualan otomatis:
- produk terlaris
- jam ramai
- ringkasan otomatis

### Response
```json
{
  "topProduct": "Air Mineral",
  "topProductQty": 27,
  "peakHour": 12,
  "peakRevenue": 287000,
  "autoSummary": "Produk terlaris Air Mineral, jam ramai 12:00."
}
```

## POST /api/automation/whatsapp-report
Queue pengiriman laporan WhatsApp.

### Response
```json
{
  "queued": true,
  "provider": "fonnte",
  "message": "Laporan harian dan omzet siap dikirim"
}
```
