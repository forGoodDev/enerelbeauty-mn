# ENEREL BEAUTY — High-Design 3D K-Beauty Storefront

Next.js 16 App Router + Framer Motion дээр бүтээсэн **ENEREL BEAUTY** (`enerelbeauty.mn`) онлайн дэлгүүрийн демо хувилбар.

## Байгууллагын мэдээлэл
- **Брэнд:** ENEREL BEAUTY (2019 оноос хойш БНСУ-ын 50+ Clean Beauty брэндийн 100% оригнал импортлогч)
- **Хаяг:** ХУД 2-р хороо, 19-р хороолол, PARAGON MALL 4 давхар 405А (11:00–20:00)
- **Утас:** `8005-9466` | **Имэйл:** `Enerelbeautystore@gmail.com`
- **Сошиал:** [Instagram](https://www.instagram.com/enerel_beauty_store/) · [Facebook](https://www.facebook.com/enerelbeauty)

## Дизайн ба хуудасны бүтэц (`[1.1]`)
- **Өнгө төрх:** Логоны rosewood-coral (`#d9b8bc`) ба гүн velvet garnet (`#221019`) + champagne serum gold (`#f4d09b`) өдрийн/шөнийн хос систем (орон нутгийн цагаар автоматаар + гар товчлуур).
- `app/page.tsx` — **Maximalist 3D Flagship**:
  - `HeroStage3D` — 60fps шингэн serum droplet canvas + хулгана дагах олон давхаргат 3D diorama (`MAGGIE COLLECTION II` + `d'Alba Vita Toning Serum` + `AESTURA ATOBARRIER 365`)
  - `BrandConstellation` — 50+ K-Beauty брэндийн хөдөлгөөнт зам
  - `SkinDiagnosticShowcase` — `layoutId` морфинг табтай бестселлер/хямдрал/төрлийн сонголт + Quick-View
  - `RoutineBuilder3D` — Арьсны төрөлд тохирсон 4 шатлалт 3D K-Beauty рутин угсрагч (`-12%`)
  - `EditorialSpotlight` — `AESTURA ATOBARRIER 365` (`2048×900`) & `MAGGIE BRAND` онцлох үзүүлэн
  - `GlowClubSection` & `BeautyAdvisorWidget` — VIP бүртгэл (`ENEREL10`), зөвлөх чат, Paragon Mall 4F цаг захиалга
- `app/catalog/page.tsx` — Бүх `431` барааг ангилал, брэнд, арьсны төрөл, арьсны асуудал, үнэ, үлдэгдлээр шүүх хуудас
- `app/products/[id]/page.tsx` — Бүх `431` бүтээгдэхүүний статик pre-render дэлгэрэнгүй хуудас (StorePay/PocketZero `4×` хуваалт, өнгө/хэмжээ сонголт, бэлэн үлдэгдэл)

## Каталог импорт (`[1.2]`)
```bash
npm run catalog:import
```
- Импортын эх сурвалж: `https://enerelbeauty.mn/products?page=1..19`
- Нийт: **431** бүтээгдэхүүн (**416** бэлэн, **15** түр дууссан), **7,512 ш** бодит үлдэгдэл, **61** хямдралтай, **17** бестселлер, **13** ангилал, **6** арьсны төрөл, **4** арьсны асуудал.

## Гарын авлагууд
- `[1.3]` QPay болон eBarimt: [docs/qpay-ebarimt.md](docs/qpay-ebarimt.md)
- `[1.4]` Хүргэлт ба захиалгын мэдэгдэл: [docs/delivery-notifications.md](docs/delivery-notifications.md)
- `[1.5]` Туршилтын захиалга ба домэйн нээлт: [docs/launch-test-order.md](docs/launch-test-order.md)
