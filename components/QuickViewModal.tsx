"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import type { Product } from "@/lib/catalog";
import {
  formatMnt,
  formatQuarterSplit,
  getEffectivePrice,
  getStockBadge,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";

function QuickViewBody({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart } = useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [sel, setSel] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const o of product.options) {
      if (o.values[0]) init[o.title] = o.values[0];
    }
    return init;
  });

  const price = getEffectivePrice(product.price, product.salePrice);
  const stock = getStockBadge(product.stock, product.hasInventory);
  const optStr =
    product.options.length > 0
      ? product.options.map((o) => `${o.title}: ${sel[o.title] ?? o.values[0]}`).join(" · ")
      : null;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.35rem", padding: "1.35rem" }}>
      <div>
        <div style={{ position: "relative", aspectRatio: "1 / 1", background: "#fff", borderRadius: "10px", overflow: "hidden" }}>
          <Image src={product.images[imgIdx] ?? product.images[0]} alt={product.name} fill sizes="320px" style={{ objectFit: "contain", padding: "0.5rem" }} />
        </div>
        {product.images.length > 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.45rem", marginTop: "0.6rem" }}>
            {product.images.slice(0, 4).map((u, i) => (
              <button key={u} type="button" className={`pdp-thumb${imgIdx === i ? " active" : ""}`} onClick={() => setImgIdx(i)}>
                <Image src={u} alt={`${product.name} ${i + 1}`} fill sizes="80px" style={{ objectFit: "contain" }} />
              </button>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
          <div>
            <span className="brand-label">{product.brand} · {product.sku}</span>
            <h2 style={{ fontSize: "1.2rem", margin: "0.25rem 0 0", lineHeight: 1.25 }}>
              {product.name}
            </h2>
          </div>
          <button type="button" className="filter-chip" onClick={onClose} aria-label="Хаах">
            <X size={15} />
          </button>
        </div>

        <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
          <strong style={{ fontSize: "1.35rem" }}>{formatMnt(price)}</strong>
          {product.salePrice !== null && (
            <span className="price-old">{formatMnt(product.price)}</span>
          )}
        </div>
        <div style={{ fontSize: "0.78rem", color: "var(--ink-secondary)" }}>
          StorePay / PocketZero: <strong>4 × {formatQuarterSplit(price)}</strong> ·{" "}
          <span className={`stock-text ${stock.tone}`}>{stock.label}</span>
        </div>

        {product.options.map((opt) => (
          <div key={opt.title}>
            <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", marginBottom: "0.35rem" }}>
              {opt.title}: {sel[opt.title]}
            </div>
            <div className="chip-row">
              {opt.values.map((v) => (
                <button
                  key={v}
                  type="button"
                  className={`filter-chip${sel[opt.title] === v ? " active" : ""}`}
                  onClick={() => setSel((p) => ({ ...p, [opt.title]: v }))}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        ))}

        {product.shortDescription && (
          <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--ink-secondary)", display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {product.shortDescription}
          </p>
        )}

        <div style={{ marginTop: "auto", display: "grid", gap: "0.55rem", paddingTop: "0.5rem" }}>
          <button
            type="button"
            className="btn btn-dark"
            disabled={!product.inStock}
            onClick={() => {
              addToCart(product, optStr, true);
              onClose();
            }}
          >
            <ShoppingBag size={16} /> Сагсанд нэмэх
          </button>
          <Link href={`/products/${product.id}`} onClick={onClose} className="btn btn-outline">
            Бүрэн мэдээлэл үзэх <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  return (
    <AnimatePresence>
      {quickViewProduct && (
        <motion.div
          className="overlay-backdrop centered"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewProduct(null);
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <QuickViewBody
              key={quickViewProduct.id}
              product={quickViewProduct}
              onClose={() => setQuickViewProduct(null)}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
