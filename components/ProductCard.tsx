"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart, Plus } from "lucide-react";
import type { Product } from "@/lib/catalog";
import {
  formatMnt,
  formatQuarterSplit,
  getDiscountPercent,
  getEffectivePrice,
  getStockBadge,
} from "@/lib/store";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const saved = isWishlisted(product.id);
  const price = getEffectivePrice(product.price, product.salePrice);
  const discount = getDiscountPercent(product.price, product.salePrice);
  const stock = getStockBadge(product.stock, product.hasInventory);
  const img1 = product.images[0];
  const img2 = product.images[1];

  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product-media">
        <div className="product-badges">
          <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap" }}>
            {discount !== null && <span className="tag-pill sale">-{discount}%</span>}
            {product.bestseller && <span className="tag-pill best">Top</span>}
            {!product.inStock && <span className="tag-pill out">Дууссан</span>}
          </div>
          <button
            type="button"
            className={`wish-btn${saved ? " saved" : ""}`}
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? "Хадгалснаас хасах" : "Хадгалах"}
          >
            <Heart size={14} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>

        <Link
          href={`/products/${product.id}`}
          style={{ position: "relative", display: "block", width: "100%", height: "100%" }}
          aria-label={product.name}
        >
          <Image
            src={img1}
            alt={product.name}
            fill
            sizes="(max-width: 720px) 50vw, (max-width: 1080px) 33vw, 24vw"
            style={{ objectFit: "contain", padding: "0.45rem" }}
          />
          {img2 && (
            <Image
              src={img2}
              alt={`${product.name} — нэмэлт зураг`}
              fill
              className="img-alt"
              sizes="(max-width: 720px) 50vw, (max-width: 1080px) 33vw, 24vw"
              style={{ objectFit: "contain", padding: "0.45rem", background: "var(--bg-frame)" }}
            />
          )}
        </Link>

        <div className="product-hover-bar">
          <button
            type="button"
            className="hover-btn"
            onClick={() => setQuickViewProduct(product)}
          >
            <Eye size={13} /> Хурдан үзэх
          </button>
          <button
            type="button"
            className="hover-btn"
            disabled={!product.inStock}
            onClick={() => addToCart(product, null, true)}
          >
            <Plus size={13} /> Сагслах
          </button>
        </div>
      </div>

      <div className="product-body">
        <span className="brand-label">{product.brand}</span>
        <h3 className="product-title">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>

        <div className="price-row">
          <span className="price-main">{formatMnt(price)}</span>
          {product.salePrice !== null && (
            <span className="price-old">{formatMnt(product.price)}</span>
          )}
        </div>
        <div className="bnpl-hint">
          StorePay / PocketZero: <strong>4 × {formatQuarterSplit(price)}</strong>
        </div>

        <div className="card-foot">
          <span className={`stock-text ${stock.tone}`}>{stock.label}</span>
          <button
            type="button"
            className="mini-add"
            disabled={!product.inStock}
            onClick={() => addToCart(product, null, true)}
          >
            + Сагс
          </button>
        </div>
      </div>
    </motion.article>
  );
}
