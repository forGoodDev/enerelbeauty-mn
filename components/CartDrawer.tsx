"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, formatQuarterSplit, getEffectivePrice, STORE } from "@/lib/store";
import { PRODUCTS } from "@/lib/catalog";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    routineDiscount,
    glowPointsEarned,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const upsell = useMemo(() => {
    const inBag = new Set(cart.map((c) => c.productId));
    return (
      PRODUCTS.find((p) => !inBag.has(p.id) && p.inStock && p.bestseller && p.price <= 60000) ??
      PRODUCTS.find((p) => !inBag.has(p.id) && p.inStock)
    );
  }, [cart]);

  const net = Math.max(0, cartSubtotal - routineDiscount);
  const toFreeShip = Math.max(0, STORE.freeDeliveryThreshold - net);
  const toSamples = Math.max(0, STORE.freeSamplesThreshold - net);
  const pct = Math.min(100, Math.round((net / STORE.freeSamplesThreshold) * 100));
  const shipFee = net === 0 || net >= STORE.freeDeliveryThreshold ? 0 : STORE.deliveryFee;
  const total = net + shipFee;

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Сагс"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <motion.div
            className="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1.15rem 1.35rem",
                background: "var(--bg-boutique)",
                color: "var(--ink-light)",
                borderBottom: "1px solid var(--border-boutique)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                <ShoppingBag size={17} color="var(--accent-champagne)" />
                <strong style={{ letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.86rem" }}>
                  Таны сагс ({cartCount})
                </strong>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Хаах"
                className="glass-pill"
                style={{ height: "34px", padding: "0 0.55rem" }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                padding: "0.85rem 1.35rem",
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border-subtle)",
                fontSize: "0.78rem",
              }}
            >
              {net === 0 ? (
                <span>
                  <strong>120,000₮</strong> хүргэлт үнэгүй · <strong>180,000₮</strong> K-Beauty Sample Pouch үнэгүй!
                </span>
              ) : toFreeShip > 0 ? (
                <span>
                  Үнэгүй хүргэлт авахад <strong>{formatMnt(toFreeShip)}</strong> дутуу байна.
                </span>
              ) : toSamples > 0 ? (
                <span>
                  <strong style={{ color: "var(--status-ok)" }}>Үнэгүй хүргэлт нээгдлээ!</strong>{" "}
                  <strong>{formatMnt(toSamples)}</strong> нэмээд K-Beauty Sample Pouch үнэгүй аваарай.
                </span>
              ) : (
                <strong style={{ color: "var(--status-ok)" }}>
                  Үнэгүй хүргэлт + K-Beauty Sample Pouch бэлэг нээгдлээ!
                </strong>
              )}
              <div className="reward-track">
                <div className="reward-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div style={{ flex: 1, overflowY: "auto", padding: "1.1rem 1.35rem", display: "grid", gap: "0.95rem", alignContent: "start" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem", color: "var(--ink-secondary)" }}>
                  <p style={{ margin: "0 0 1.2rem" }}>Таны сагс хоосон байна.</p>
                  <Link href="/catalog" className="btn btn-dark" onClick={() => setCartOpen(false)}>
                    Каталог үзэх
                  </Link>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "72px 1fr",
                        gap: "0.85rem",
                        paddingBottom: "0.9rem",
                        borderBottom: "1px solid var(--border-subtle)",
                      }}
                    >
                      <div style={{ position: "relative", width: "72px", height: "72px", background: "#fff", borderRadius: "8px", overflow: "hidden" }}>
                        <Image src={item.image} alt={item.name} fill sizes="76px" style={{ objectFit: "contain", padding: "0.25rem" }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", gap: "0.4rem" }}>
                          <Link
                            href={`/products/${item.productId}`}
                            onClick={() => setCartOpen(false)}
                            style={{ fontWeight: 700, fontSize: "0.84rem", lineHeight: 1.25 }}
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Устгах"
                            style={{ border: "none", background: "transparent", cursor: "pointer", padding: 0, color: "var(--ink-secondary)" }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        {item.selectedOption && (
                          <span style={{ fontSize: "0.72rem", color: "var(--ink-secondary)" }}>
                            {item.selectedOption}
                          </span>
                        )}
                        <strong style={{ fontSize: "0.9rem" }}>{formatMnt(item.unitPrice * item.quantity)}</strong>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginTop: "0.2rem" }}>
                          <button
                            type="button"
                            className="filter-chip"
                            style={{ padding: "0.2rem 0.55rem" }}
                            onClick={() => updateQuantity(item.key, -1)}
                          >
                            <Minus size={11} />
                          </button>
                          <span style={{ minWidth: "20px", textAlign: "center", fontWeight: 700, fontSize: "0.82rem" }}>
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            className="filter-chip"
                            style={{ padding: "0.2rem 0.55rem" }}
                            disabled={item.quantity >= item.maxStock}
                            onClick={() => updateQuantity(item.key, 1)}
                          >
                            <Plus size={11} />
                          </button>
                          <span style={{ fontSize: "0.68rem", color: "var(--ink-secondary)", marginLeft: "auto" }}>
                            Үлдэгдэл: {item.maxStock}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {upsell && (
                    <div
                      style={{
                        padding: "0.8rem",
                        background: "var(--bg-elevated)",
                        border: "1px dashed var(--accent-crimson)",
                        borderRadius: "10px",
                      }}
                    >
                      <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--accent-crimson)", marginBottom: "0.45rem" }}>
                        {cartCount < 3
                          ? "3+ бараа болгоод -12% рутин хөнгөлөлт нээгээрэй"
                          : "Рутингаа гүйцээх бестселлер"}
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "48px 1fr auto", gap: "0.65rem", alignItems: "center" }}>
                        <div style={{ position: "relative", width: "48px", height: "48px", background: "#fff", borderRadius: "6px", overflow: "hidden" }}>
                          <Image src={upsell.images[0]} alt={upsell.name} fill sizes="52px" style={{ objectFit: "contain" }} />
                        </div>
                        <div>
                          <strong style={{ fontSize: "0.78rem", display: "block", lineHeight: 1.2 }}>{upsell.name}</strong>
                          <span style={{ fontSize: "0.76rem", fontWeight: 800 }}>
                            {formatMnt(getEffectivePrice(upsell.price, upsell.salePrice))}
                          </span>
                        </div>
                        <button type="button" className="mini-add" onClick={() => addToCart(upsell, null, false)}>
                          + Нэмэх
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div style={{ padding: "1.1rem 1.35rem", borderTop: "1px solid var(--border-strong)", background: "var(--bg-elevated)", display: "grid", gap: "0.42rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                  <span>Барааны дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                {routineDiscount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem", color: "var(--status-ok)", fontWeight: 700 }}>
                    <span>Рутин багцын хөнгөлөлт ({cartCount >= 3 ? "-12%" : "-7%"})</span>
                    <span>-{formatMnt(routineDiscount)}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.84rem" }}>
                  <span>УБ хүргэлт</span>
                  <span>{shipFee === 0 ? "Үнэгүй" : formatMnt(shipFee)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.08rem", paddingTop: "0.4rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <span>Нийт төлөх</span>
                  <span>{formatMnt(total)}</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "var(--ink-secondary)" }}>
                  StorePay / PocketZero: <strong>4 × {formatQuarterSplit(total)}</strong> ·{" "}
                  <span style={{ color: "var(--accent-crimson)", fontWeight: 700 }}>
                    <Sparkles size={12} style={{ display: "inline" }} /> +{formatMnt(glowPointsEarned)} оноо
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-dark"
                  style={{ width: "100%", marginTop: "0.35rem" }}
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                >
                  Захиалга баталгаажуулах (Демо)
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
