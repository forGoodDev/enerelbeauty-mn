"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import {
  BRANDS,
  CATEGORIES,
  PRODUCTS,
  SKIN_CONCERNS,
  SKIN_TYPES,
} from "@/lib/catalog";
import { getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

type SortKey = "bestseller" | "newest" | "price-asc" | "price-desc" | "stock-desc";

export function CatalogExplorer() {
  const sp = useSearchParams();
  const { wishlistIds } = useStore();

  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string>(sp.get("category") ?? "all");
  const [brand, setBrand] = useState<string>(sp.get("brand") ?? "all");
  const [skinType, setSkinType] = useState<string>(sp.get("skin") ?? "all");
  const [concern, setConcern] = useState<string>(sp.get("concern") ?? "all");
  const [onlySale, setOnlySale] = useState<boolean>(sp.get("sale") === "1");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(true);
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(sp.get("wishlist") === "1");
  const [sortBy, setSortBy] = useState<SortKey>("bestseller");
  const [limit, setLimit] = useState<number>(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catNum = categoryId === "all" ? null : Number(categoryId);

    const list = PRODUCTS.filter((p) => {
      if (catNum && !p.categoryIds.includes(catNum)) return false;
      if (brand !== "all" && p.brand.toLowerCase() !== brand.toLowerCase()) return false;
      if (skinType !== "all" && !p.skinTypes.includes(skinType)) return false;
      if (concern !== "all" && !p.skinConcerns.includes(concern)) return false;
      if (onlySale && p.salePrice === null) return false;
      if (onlyInStock && !p.inStock) return false;
      if (onlyWishlist && !wishlistIds.includes(p.id)) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.sku} ${p.categoryName} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(a.price, a.salePrice) -
          getEffectivePrice(b.price, b.salePrice),
      );
    } else if (sortBy === "price-desc") {
      sorted.sort(
        (a, b) =>
          getEffectivePrice(b.price, b.salePrice) -
          getEffectivePrice(a.price, a.salePrice),
      );
    } else if (sortBy === "stock-desc") {
      sorted.sort((a, b) => b.stock - a.stock);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => b.id - a.id);
    } else {
      sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.id - a.id);
    }
    return sorted;
  }, [
    query,
    categoryId,
    brand,
    skinType,
    concern,
    onlySale,
    onlyInStock,
    onlyWishlist,
    wishlistIds,
    sortBy,
  ]);

  const shown = filtered.slice(0, limit);

  const resetAll = () => {
    setQuery("");
    setCategoryId("all");
    setBrand("all");
    setSkinType("all");
    setConcern("all");
    setOnlySale(false);
    setOnlyInStock(true);
    setOnlyWishlist(false);
    setSortBy("bestseller");
    setLimit(24);
  };

  return (
    <section className="section-block">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">ENEREL BEAUTY · Full K-Beauty Archive</span>
            <h1 className="section-title">Бүх бүтээгдэхүүн ба бэлэн үлдэгдэл</h1>
          </div>
          <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: "0.92rem" }}>
            Нийт <strong>{filtered.length}</strong> бүтээгдэхүүн илэрлээ
          </p>
        </div>

        <div className="controls-panel">
          <div className="controls-row">
            <label style={{ position: "relative", display: "block" }}>
              <Search
                size={16}
                style={{
                  position: "absolute",
                  left: "0.85rem",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--ink-secondary)",
                }}
              />
              <input
                type="search"
                className="field-input"
                style={{ paddingLeft: "2.45rem" }}
                placeholder="Брэнд, нэр, орц (AESTURA, d'Alba, SPF, Ceramide...) хайх"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(24);
                }}
              />
            </label>

            <select
              className="field-select"
              aria-label="Брэндээр шүүх"
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setLimit(24);
              }}
            >
              <option value="all">Бүх брэнд ({BRANDS.length})</option>
              {BRANDS.slice(0, 45).map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>

            <select
              className="field-select"
              aria-label="Арьсны төрөл"
              value={skinType}
              onChange={(e) => {
                setSkinType(e.target.value);
                setLimit(24);
              }}
            >
              <option value="all">Арьсны бүх төрөл</option>
              {SKIN_TYPES.map((s) => (
                <option key={s.id} value={s.name}>
                  {s.name} ({s.count})
                </option>
              ))}
            </select>

            <select
              className="field-select"
              aria-label="Эрэмбэлэх"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
            >
              <option value="bestseller">Бестселлер эхэндээ</option>
              <option value="newest">Шинэ ирэлт</option>
              <option value="price-asc">Үнэ: Багаас их</option>
              <option value="price-desc">Үнэ: Ихээс бага</option>
              <option value="stock-desc">Үлдэгдэл ихтэй</option>
            </select>
          </div>

          <div className="chip-row" role="group" aria-label="Ангилал">
            <button
              type="button"
              className={`filter-chip${categoryId === "all" ? " active" : ""}`}
              onClick={() => {
                setCategoryId("all");
                setLimit(24);
              }}
            >
              Бүгд ({PRODUCTS.length})
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-chip${categoryId === String(c.id) ? " active" : ""}`}
                onClick={() => {
                  setCategoryId(String(c.id));
                  setLimit(24);
                }}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>

          <div className="chip-row" role="group" aria-label="Арьсны асуудал болон нэмэлт шүүлт">
            {SKIN_CONCERNS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`filter-chip${concern === c.name ? " active" : ""}`}
                onClick={() => {
                  setConcern((prev) => (prev === c.name ? "all" : c.name));
                  setLimit(24);
                }}
              >
                {c.name}
              </button>
            ))}
            <button
              type="button"
              className={`filter-chip${onlySale ? " active" : ""}`}
              onClick={() => setOnlySale((v) => !v)}
            >
              Зөвхөн хямдралтай
            </button>
            <button
              type="button"
              className={`filter-chip${onlyInStock ? " active" : ""}`}
              onClick={() => setOnlyInStock((v) => !v)}
            >
              Бэлэн байгаа
            </button>
            <button
              type="button"
              className={`filter-chip${onlyWishlist ? " active" : ""}`}
              onClick={() => setOnlyWishlist((v) => !v)}
            >
              Хадгалсан ({wishlistIds.length})
            </button>
            <button type="button" className="filter-chip" onClick={resetAll}>
              <RotateCcw size={12} style={{ display: "inline", verticalAlign: "-2px" }} /> Цэвэрлэх
            </button>
          </div>
        </div>

        {shown.length === 0 ? (
          <div
            style={{
              padding: "3rem 1.5rem",
              textAlign: "center",
              background: "var(--bg-surface)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <p style={{ margin: "0 0 1rem" }}>Сонгосон шүүлтүүрт тохирох бүтээгдэхүүн олдсонгүй.</p>
            <button type="button" className="btn btn-dark" onClick={resetAll}>
              Бүх барааг харах
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {shown.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {filtered.length > shown.length && (
              <div style={{ textAlign: "center", marginTop: "2.4rem" }}>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => setLimit((n) => n + 24)}
                >
                  Цааш үзэх ({shown.length} / {filtered.length})
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
