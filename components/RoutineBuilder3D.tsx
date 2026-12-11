"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { RefreshCw, ShoppingBag, Sparkles } from "lucide-react";
import { getRoutineStepCandidates, SKIN_TYPES, type Product } from "@/lib/catalog";
import { formatMnt, formatQuarterSplit, getEffectivePrice } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

const ROUTINE_STEPS = [
  { step: "01", title: "Цэвэрлэгээ", categoryId: 108694 },
  { step: "02", title: "Тонер & Эссэнс", categoryId: 108691 },
  { step: "03", title: "Сэрүм & Ампул", categoryId: 108690 },
  { step: "04", title: "Чийгшүүлэх тос", categoryId: 108688 },
];

export function RoutineBuilder3D() {
  const { addRoutineToCart, setQuickViewProduct } = useStore();
  const skinOptions = SKIN_TYPES.slice(0, 5);
  const [skinName, setSkinName] = useState<string>(
    skinOptions[2]?.name ?? skinOptions[0]?.name ?? "Хуурай, эмзэг",
  );
  const [stepIndices, setStepIndices] = useState<Record<number, number>>({});

  const stepSelections = useMemo(() => {
    return ROUTINE_STEPS.map((cfg) => {
      const candidates = getRoutineStepCandidates(cfg.categoryId, skinName);
      const chosenIdx = (stepIndices[cfg.categoryId] ?? 0) % Math.max(1, candidates.length);
      return {
        ...cfg,
        candidates,
        product: candidates[chosenIdx] ?? null,
      };
    });
  }, [skinName, stepIndices]);

  const activeProducts = stepSelections
    .map((s) => s.product)
    .filter((p): p is Product => Boolean(p));

  const rawTotal = activeProducts.reduce(
    (sum, p) => sum + getEffectivePrice(p.price, p.salePrice),
    0,
  );
  const discount = Math.round(rawTotal * 0.12);
  const netTotal = rawTotal - discount;

  const cycleStep = (categoryId: number) => {
    setStepIndices((prev) => ({ ...prev, [categoryId]: (prev[categoryId] ?? 0) + 1 }));
  };

  return (
    <section
      id="routine-3d"
      className="section-block boutique-dark"
      aria-labelledby="routine-heading"
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-champagne)" }}>
              Interactive 3D Routine Builder · -12% Set Privilege
            </span>
            <h2 id="routine-heading" className="section-title">
              Арьсны төрөлдөө 4 шатлалт K-Beauty рутин угсрах
            </h2>
          </div>

          <div className="chip-row" role="tablist" aria-label="Арьсны төрөл">
            {skinOptions.map((st) => (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={skinName === st.name}
                onClick={() => {
                  setSkinName(st.name);
                  setStepIndices({});
                }}
                className={skinName === st.name ? "btn btn-foil" : "btn btn-glass-light"}
                style={{ minHeight: "38px", padding: "0.35rem 0.95rem", fontSize: "0.7rem" }}
              >
                {st.name}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={skinName}
            className="routine-grid"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {stepSelections.map((entry, idx) => {
              const p = entry.product;
              if (!p) return null;
              const price = getEffectivePrice(p.price, p.salePrice);

              return (
                <motion.div
                  key={`${entry.categoryId}-${p.id}`}
                  className="routine-step-card"
                  initial={{ opacity: 0, rotateY: -14, y: 20 }}
                  animate={{ opacity: 1, rotateY: 0, y: 0 }}
                  whileHover={{ y: -6, rotateY: 3 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.18em", color: "var(--accent-champagne)" }}>
                      STEP {entry.step} · {entry.title.toUpperCase()}
                    </span>
                    {entry.candidates.length > 1 && (
                      <button
                        type="button"
                        onClick={() => cycleStep(entry.categoryId)}
                        className="glass-pill"
                        style={{ height: "28px", padding: "0 0.6rem", fontSize: "0.66rem" }}
                        title="Өөр бүтээгдэхүүнээр солих"
                      >
                        <RefreshCw size={11} /> Солих
                      </button>
                    )}
                  </div>

                  <div
                    className="routine-img-box"
                    onClick={() => setQuickViewProduct(p)}
                    style={{ cursor: "pointer" }}
                  >
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="(max-width: 580px) 90vw, 24vw"
                      style={{ objectFit: "contain", padding: "0.5rem" }}
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", flex: 1 }}>
                    <small style={{ color: "var(--accent-coral)", fontWeight: 700, fontSize: "0.68rem", letterSpacing: "0.12em" }}>
                      {p.brand}
                    </small>
                    <Link
                      href={`/products/${p.id}`}
                      style={{ fontSize: "0.88rem", fontWeight: 700, lineHeight: 1.25 }}
                    >
                      {p.name}
                    </Link>
                    <div style={{ marginTop: "auto", paddingTop: "0.35rem", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <strong style={{ color: "var(--accent-champagne)", fontSize: "0.98rem" }}>
                        {formatMnt(price)}
                      </strong>
                      <span style={{ fontSize: "0.7rem", color: "var(--ink-light-muted)" }}>
                        Бэлэн: {p.stock} ш
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <div className="routine-summary-bar">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--accent-champagne)", fontSize: "0.76rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              <Sparkles size={15} /> {skinName} — 4 шатлалт иж бүрдэл (-12% хэмнэлт)
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginTop: "0.3rem", flexWrap: "wrap" }}>
              <strong className="display-font" style={{ fontSize: "2rem" }}>
                {formatMnt(netTotal)}
              </strong>
              <span style={{ textDecoration: "line-through", opacity: 0.65 }}>
                {formatMnt(rawTotal)}
              </span>
              <span className="tag-pill sale">-{formatMnt(discount)} хэмнэлт</span>
              <span style={{ fontSize: "0.82rem", color: "var(--ink-light-muted)" }}>
                · StorePay 4 × {formatQuarterSplit(netTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-foil"
            onClick={() => addRoutineToCart(activeProducts)}
          >
            <ShoppingBag size={16} /> Бүтэн 4 шатлалт рутин сагслах
          </button>
        </div>
      </div>
    </section>
  );
}
