# Modern POS SaaS (Next.js App Router)

Platform Point of Sale multi-tenant, scalable, real-time, AI-powered untuk desktop/mobile/tablet.

## Stack
- Next.js + React + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL (prod) / SQLite (dev)
- NextAuth.js (siap integrasi)
- Zustand + TanStack Query (state/realtime ready)

## Fitur Inti
- POS Engine: multi-pembayaran, diskon item, offline transaction ready
- Inventory: multi-satuan, auto konversi, alert minimum stok
- Finance: hutang-piutang, cicilan, jatuh tempo
- AI Layer: prediksi stok habis (moving average), rekomendasi reorder, insight penjualan otomatis
- Automation: WhatsApp report & debt reminder
- PWA-ready architecture

## Struktur
```
/app
  /dashboard
  /pos
  /inventory
  /ai
  /reports
/lib
  /prisma
  /auth
  /ai-engine
/server
  /services
  /analytics
  /automation
/components
/hooks
/store
```

## Menjalankan
1. `npm install`
2. Set env:
   - `DATABASE_PROVIDER=sqlite`
   - `DATABASE_URL="file:./dev.db"`
3. `npx prisma generate`
4. `npx prisma db push`
5. `npm run dev`

## Monetization
- Free: limit transaksi
- Pro: fitur penuh
- Enterprise: multi cabang + SLA
