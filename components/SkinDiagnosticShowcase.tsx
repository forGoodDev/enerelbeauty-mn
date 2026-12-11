"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CATALOG_STATS, PRODUCTS } from "@/lib/catalog";
import { ProductCard } from "./ProductCard";

const TABS = [
  { id: "bestsellers", label: `Бестселлер (${CATALOG_STATS.bestsellerCount})` },
  { id: "sale", label: `Хямдралтай (${CATALOG_STATS.onSaleProducts})` },
  { id: "serum", label: "Сэрүм & Ампул" },
  { id: "makeup", label: "Make-Up" },
  { id: "sets", label: "Сэт багц" },
  { id: "spf", label: "Нарны тос" },
];

export function SkinDiagnosticShowcase() {
  const [tab, setTab] = useState("bestsellers");

  const items = useMemo(() => {
    if (tab === "bestsellers") {
      return PRODUCTS.filter((p) => p.bestseller && p.inStock).slice(0, 8);
    }
    if (tab === "sale") {
      return PRODUCTS.filter((p) => p.salePrice !== null && p.inStock).slice(0, 8);
    }
    if (tab === "serum") {
      return PRODUCTS.filter((p) => p.categoryIds.includes(108690) && p.inStock).slice(0, 8);
    }
    if (tab === "makeup") {
      return PRODUCTS.filter((p) => p.categoryIds.includes(180673) && p.inStock).slice(0, 8);
    }
    if (tab === "sets") {
      return PRODUCTS.filter((p) => p.categoryIds.includes(261796) && p.inStock).slice(0, 8);
    }
    return PRODUCTS.filter((p) => p.categoryIds.includes(108687) && p.inStock).slice(0, 8);
  }, [tab]);

  return (
    <section className="section-block" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Curated Korean Clean Beauty</span>
            <h2 id="showcase-heading" className="section-title">
              Хамгийн эрэлттэй бүтээгдэхүүнүүд
            </h2>
          </div>
          <Link href="/catalog" className="btn btn-dark">
            Бүх {CATALOG_STATS.totalProducts} бараа <ArrowRight size={15} />
          </Link>
        </div>

        <div className="morph-tab-row" role="tablist" aria-label="Ангилал">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`morph-tab-btn${active ? " active" : ""}`}
                onClick={() => setTab(t.id)}
              >
                {active && (
                  <motion.span
                    layoutId="eb-active-pill"
                    className="morph-tab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                {t.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="product-grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
