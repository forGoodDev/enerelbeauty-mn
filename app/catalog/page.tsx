import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { CATALOG_STATS } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бүх бүтээгдэхүүн — Каталог",
  description: `ENEREL BEAUTY дэлгүүрийн ${CATALOG_STATS.totalProducts} шилдэг K-Beauty бүтээгдэхүүн, бодит үнэ ба ${CATALOG_STATS.totalStockUnits} ширхэг бэлэн үлдэгдэл.`,
};

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <section className="section-block">
          <div className="container">Каталог ачаалж байна...</div>
        </section>
      }
    >
      <CatalogExplorer />
    </Suspense>
  );
}
