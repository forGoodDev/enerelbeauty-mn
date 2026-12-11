# [1.3] Connect QPay and eBarimt — ENEREL BEAUTY

> **Төлөв:** `manual` — erxes 3.0 админ холболт болон QPay/StorePay/PocketZero/eBarimt-ийн амьд merchant эрх байхгүй тул админаар гараар тохируулна. Storefront дээрх checkout нь тодорхой тэмдэглэсэн **DEMO / СИМУЛЯЦИ** юм.

## 1. QPay болон BNPL (StorePay / Pocket Zero) холбох
1. erxes 3.0 админд **Settings → Payments → Payment Methods → QPay** хэсэгт ENEREL BEAUTY-ийн QPay v2 merchant `Username`, `Password`, `Invoice Code` болон callback URL-ийг оруулж шалгана.
2. Хэрэв StorePay болон Pocket Zero 0% хувааж төлөх сувгийг нэмэх бол **Settings → Payments → Payment Methods** дээр тус тусын merchant тохиргоог идэвхжүүлнэ (хүргэлтийн `8,000₮` дүрэмтэй уялдуулна).

## 2. eBarimt холболт (НӨАТ-ын статус шалгах)
> **Анхаарах:** Одоогийн `enerelbeauty.mn` сайт дээр *"НӨАТ ороогүй үнэ учир НӨАТ-ын баримт одоогоор олгогдохгүй байгаа"* гэсэн тайлбар байгаа тул eBarimt идэвхжүүлэх эсэхийг ENEREL BEAUTY-тэй баталгаажуулсны дараа гүйцэтгэнэ.

1. Идэвхжүүлэх шийдвэр гарвал **eBarimt → POS in eBarimt config** дээр `PARAGON MALL 4F 405A` салбарын PosAPI 3.0 мэдээллийг бүртгэнэ.
2. **eBarimt → Stage in eBarimt config** дээр захиалга **Төлбөр баталгаажсан (Paid)** төлөвт ормогц баримт олгохоор холбоно.
