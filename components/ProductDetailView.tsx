"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Product } from "@/lib/catalog";
import {
  formatMnt,
  formatQuarterSplit,
  getDiscountPercent,
  getEffectivePrice,
  getStockBadge,
  STORE,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

export function ProductDetailView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addToCart, setCheckoutOpen, toggleWishlist, isWishlisted, setAdvisorOpen } =
    useStore();
  const [imgIdx, setImgIdx] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const o of product.options) {
      if (o.values[0]) init[o.title] = o.values[0];
    }
    return init;
  });

  const saved = isWishlisted(product.id);
  const price = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stock = getStockBadge(product.stock, product.hasInventory);
  const optionLabel =
    product.options.length > 0
      ? product.options
          .map((o) => `${o.title}: ${selected[o.title] ?? o.values[0]}`)
          .join(" · ")
      : null;

  return (
    <section className="section-block">
      <div className="container">
        <div style={{ marginBottom: "1.4rem" }}>
          <Link
            href="/catalog"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              fontSize: "0.84rem",
              color: "var(--ink-secondary)",
            }}
          >
            <ArrowLeft size={15} /> Каталог руу буцах
          </Link>
        </div>

        <div className="pdp-grid">
          <div>
            <div className="pdp-main-img">
              <Image
                src={product.images[imgIdx] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 48vw"
                style={{ objectFit: "contain", padding: "0.8rem" }}
              />
            </div>

            {product.images.length > 1 && (
              <div className="pdp-thumbs">
                {product.images.slice(0, 5).map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    className={`pdp-thumb${imgIdx === i ? " active" : ""}`}
                    onClick={() => setImgIdx(i)}
                  >
                    <Image
                      src={src}
                      alt={`${product.name} ${i + 1}`}
                      fill
                      sizes="110px"
                      style={{ objectFit: "contain", padding: "0.25rem" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="eyebrow">
              {product.brand} · {product.sku}
            </span>
            <h1 className="section-title" style={{ marginTop: "0.6rem", fontSize: "clamp(1.7rem, 3vw, 2.5rem)" }}>
              {product.name}
            </h1>

            <div style={{ display: "flex", alignItems: "baseline", gap: "0.8rem", margin: "1.1rem 0 0.4rem" }}>
              <strong style={{ fontSize: "1.8rem" }}>{formatMnt(price)}</strong>
              {product.salePrice !== null && (
                <>
                  <span className="price-old" style={{ fontSize: "1.05rem" }}>
                    {formatMnt(product.price)}
                  </span>
                  {discount !== null && <span className="tag-pill sale">-{discount}%</span>}
                </>
              )}
            </div>

            <div
              style={{
                padding: "0.75rem 1rem",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "10px",
                fontSize: "0.84rem",
                margin: "0.6rem 0 1rem",
              }}
            >
              <strong>StorePay / Pocket Zero (0% хүү):</strong> 4 хувааж төлөх —{" "}
              <strong style={{ color: "var(--accent-crimson)" }}>
                4 × {formatQuarterSplit(price)}
              </strong>
            </div>

            <p className={`stock-text ${stock.tone}`} style={{ margin: "0 0 0.5rem", fontSize: "0.88rem" }}>
              <Check size={14} style={{ display: "inline", verticalAlign: "-2px" }} />{" "}
              {stock.label} (Бүртгэлтэй үлдэгдэл: {product.stock} ш)
            </p>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
              <Sparkles size={13} style={{ display: "inline", verticalAlign: "-2px", color: "var(--accent-crimson)" }} />{" "}
              Энэ бүтээгдэхүүнээс +{formatMnt(Math.round(price * 0.05))} Glow Club оноо · 3+ бараа авбал -12%
            </p>

            {product.options.map((opt) => (
              <div key={opt.title} style={{ marginBottom: "1.1rem" }}>
                <div style={{ fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.45rem" }}>
                  {opt.title}: <strong>{selected[opt.title]}</strong>
                </div>
                <div className="chip-row">
                  {opt.values.map((v) => (
                    <button
                      key={v}
                      type="button"
                      className={`filter-chip${selected[opt.title] === v ? " active" : ""}`}
                      onClick={() => setSelected((prev) => ({ ...prev, [opt.title]: v }))}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", margin: "1.2rem 0" }}>
              <button
                type="button"
                className="btn btn-dark"
                style={{ flex: "1 1 200px" }}
                disabled={!product.inStock}
                onClick={() => addToCart(product, optionLabel, true)}
              >
                <ShoppingBag size={16} /> Сагсанд нэмэх
              </button>
              <button
                type="button"
                className="btn btn-foil"
                style={{ flex: "1 1 170px" }}
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, optionLabel, false);
                  setCheckoutOpen(true);
                }}
              >
                Шууд захиалах (Демо)
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хадгалах"
              >
                <Heart size={16} fill={saved ? "currentColor" : "none"} />
              </button>
            </div>

            {product.shortDescription && (
              <p style={{ margin: "1rem 0", fontSize: "0.92rem", color: "var(--ink-secondary)", whiteSpace: "pre-line" }}>
                {product.shortDescription}
              </p>
            )}

            {(product.skinTypes.length > 0 || product.skinConcerns.length > 0) && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", margin: "1rem 0" }}>
                {product.skinTypes.map((st) => (
                  <span key={st} className="tag-pill best">
                    {st}
                  </span>
                ))}
                {product.skinConcerns.map((sc) => (
                  <span key={sc} className="tag-pill sale">
                    {sc}
                  </span>
                ))}
              </div>
            )}

            <div
              style={{
                display: "grid",
                gap: "0.65rem",
                padding: "1.1rem",
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "12px",
                fontSize: "0.82rem",
                color: "var(--ink-secondary)",
              }}
            >
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <Truck size={16} color="var(--accent-crimson)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{STORE.deliveryRule}</span>
              </div>
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <ShieldCheck size={16} color="var(--accent-crimson)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>100% БНСУ-аас шууд импортолсон оригнал баталгаа.</span>
              </div>
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: "100%", minHeight: "40px" }}
                onClick={() => setAdvisorOpen(true)}
              >
                <Calendar size={14} /> Paragon Mall 4F-т арьсны зөвлөгөө авах
              </button>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: "3.8rem" }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">Хослуулан хэрэглэх</span>
                <h2 className="section-title">Төстэй бүтээгдэхүүнүүд</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
