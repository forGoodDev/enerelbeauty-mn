export const STORE = {
  id: 8807,
  name: "ENEREL BEAUTY",
  founded: "2019",
  tagline: "Seoul Clean K-Beauty · 100% Original · Since 2019",
  taglineMn:
    "2019 оноос хойш БНСУ-ын шилдэг Clean Beauty брэндүүдийн 100% оригнал бүтээгдэхүүнийг хадгалалт, тээвэрлэлтийн өндөр горимтойгоор хамгийн боломжит үнээр хүргэнэ.",
  logo: "https://cdn.zochil.shop/b9a15eef-629a-4653-be6b-1eba7abdafba.png",
  campaignMaggie: "https://cdn.zochil.shop/1d603d67-1711-49c4-9df6-488235511a0e.jpg",
  campaignAestura: "https://cdn.zochil.shop/7e3a6cf5-d2d5-4cc1-8d21-6e3371cb5a5c.jpg",
  phone: "8005-9466",
  phoneHref: "tel:+97680059466",
  email: "Enerelbeautystore@gmail.com",
  address: "ХУД 2-р хороо, 19-р хороолол · PARAGON MALL 4 давхар 405А",
  addressShort: "PARAGON MALL · 4F 405A",
  hours: "Өдөр бүр 11:00 – 20:00",
  website: "https://enerelbeauty.mn",
  facebook: "https://www.facebook.com/enerelbeauty",
  instagram: "https://www.instagram.com/enerel_beauty_store/",
  deliveryFee: 6000,
  bnplDeliveryFee: 8000,
  freeDeliveryThreshold: 120000,
  freeSamplesThreshold: 180000,
  deliveryRule:
    "18:00 цагаас өмнөх баталгаажсан захиалга маргааш нь, 18:00-с хойшхи захиалга 48 цагийн дотор хүргэгдэнэ. Хөдөө орон нутагт унаанд тавьж өгнө.",
  bnplRule:
    "StorePay болон Pocket Zero 0% хүүтэй хувааж төлөх нөхцөлөөр авсан тохиолдолд хүргэлтийн төлбөр 8,000₮.",
  returnRule:
    "100% оригнал баталгаат гоо сайхны бүтээгдэхүүн тул задлаагүй тохиолдолд хүлээн авах үедээ шалгаж авна уу.",
} as const;

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function formatQuarterSplit(amount: number): string {
  return formatMnt(Math.ceil(amount / 4));
}

export function getDiscountPercent(price: number, salePrice: number | null): number | null {
  if (!salePrice || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

export function getEffectivePrice(price: number, salePrice: number | null): number {
  return salePrice && salePrice < price ? salePrice : price;
}

export function getStockBadge(stock: number, hasInventory: boolean): {
  label: string;
  tone: "ok" | "low" | "out";
} {
  if (!hasInventory) return { label: "Бэлэн байгаа", tone: "ok" };
  if (stock <= 0) return { label: "Түр дууссан", tone: "out" };
  if (stock <= 4) return { label: `Цөөн үлдсэн · ${stock} ш`, tone: "low" };
  return { label: `Бэлэн · ${stock} ш`, tone: "ok" };
}
