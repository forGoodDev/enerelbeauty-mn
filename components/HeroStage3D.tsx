"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { formatMnt, formatQuarterSplit, getEffectivePrice, STORE } from "@/lib/store";
import { CATALOG_STATS, getProductById, SKIN_CONCERNS } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { SerumPrismCanvas } from "./SerumPrismCanvas";

const HERO_DALBA_ID = 1005821;
const HERO_AESTURA_ID = 897350;

export function HeroStage3D() {
  const { setQuickViewProduct } = useStore();
  const dalba = getProductById(HERO_DALBA_ID);
  const aestura = getProductById(HERO_AESTURA_ID);

  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 120, damping: 18 });
  const ry = useSpring(rawRy, { stiffness: 120, damping: 18 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRx.set((0.5 - py) * 10);
    rawRy.set((px - 0.5) * 12);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
  };

  return (
    <section className="hero-salon">
      <SerumPrismCanvas />

      <div className="container">
        <div className="hero-salon-grid">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow" style={{ color: "var(--accent-champagne)" }}>
              Seoul Clean K-Beauty · Paragon Mall 4F
            </span>

            <h1 className="hero-masthead">
              Glass-Skin <em className="foil-text">Luxury</em>,
              <br />
              Curated in 3D.
            </h1>

            <p className="hero-desc">{STORE.taglineMn}</p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a href="#routine-3d" className="btn btn-foil">
                <Layers size={16} /> 3D Рутин бүтээх (-12%)
              </a>
              <Link href="/catalog" className="btn btn-glass-light">
                Бүх {CATALOG_STATS.totalProducts} бараа <ArrowRight size={15} />
              </Link>
            </div>

            <div className="concern-launcher" aria-label="Арьсны асуудлаар хайх">
              {SKIN_CONCERNS.map((c) => (
                <Link
                  key={c.id}
                  href={`/catalog?concern=${encodeURIComponent(c.name)}`}
                  className="concern-pill"
                >
                  ✦ {c.name} ({c.count})
                </Link>
              ))}
            </div>

            <div className="hero-kpi-row">
              <div className="hero-kpi">
                <strong className="foil-text">{CATALOG_STATS.totalProducts}</strong>
                <span>Оригнал бараа</span>
              </div>
              <div className="hero-kpi">
                <strong className="foil-text">
                  {CATALOG_STATS.totalStockUnits.toLocaleString("en-US")}
                </strong>
                <span>Бэлэн нөөц (ш)</span>
              </div>
              <div className="hero-kpi">
                <strong className="foil-text">50+</strong>
                <span>БНСУ-ын брэнд</span>
              </div>
            </div>
          </motion.div>

          {/* True Multi-Plane Interactive 3D Floating Diorama */}
          <motion.div
            className="diorama-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            <motion.div
              className="diorama-stage"
              style={{ rotateX: rx, rotateY: ry }}
            >
              {/* Back Depth Plane: MAGGIE COLLECTION II Vogue Editorial */}
              <div className="diorama-backdrop-plate">
                <Image
                  src={STORE.campaignMaggie}
                  alt="ENEREL BEAUTY — MAGGIE COLLECTION II Editorial"
                  fill
                  priority
                  sizes="(max-width: 980px) 90vw, 38vw"
                  style={{ objectFit: "cover", objectPosition: "center top" }}
                />
              </div>

              {/* Center Floating 3D Glass Prism: d'Alba Dripping Golden Serum */}
              {dalba && (
                <motion.button
                  type="button"
                  className="diorama-serum-prism"
                  onClick={() => setQuickViewProduct(dalba)}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "1 / 1",
                      borderRadius: "10px",
                      overflow: "hidden",
                      background: "#ffffff",
                      marginBottom: "0.6rem",
                    }}
                  >
                    <Image
                      src={dalba.images[0]}
                      alt={dalba.name}
                      fill
                      priority
                      sizes="(max-width: 980px) 60vw, 24vw"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "0.4rem" }}>
                    <div>
                      <small style={{ display: "block", fontSize: "0.62rem", letterSpacing: "0.16em", color: "var(--accent-champagne)", textTransform: "uppercase" }}>
                        {dalba.brand} · 3D Spotlight
                      </small>
                      <strong style={{ fontSize: "0.86rem", display: "block", lineHeight: 1.2 }}>
                        Vita Toning Serum Lotion
                      </strong>
                      <span style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--accent-champagne)" }}>
                        {formatMnt(getEffectivePrice(dalba.price, dalba.salePrice))} · 4×{" "}
                        {formatQuarterSplit(getEffectivePrice(dalba.price, dalba.salePrice))}
                      </span>
                    </div>
                    <ArrowUpRight size={17} color="var(--accent-champagne)" />
                  </div>
                </motion.button>
              )}

              {/* Foreground Floating Card: AESTURA ATOBARRIER 365 */}
              {aestura && (
                <motion.button
                  type="button"
                  className="diorama-float-bottom"
                  onClick={() => setQuickViewProduct(aestura)}
                  whileHover={{ scale: 1.03 }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: "74px",
                      height: "74px",
                      borderRadius: "10px",
                      overflow: "hidden",
                      background: "#ffffff",
                    }}
                  >
                    <Image
                      src={aestura.images[0]}
                      alt={aestura.name}
                      fill
                      sizes="80px"
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                  <div>
                    <small style={{ display: "block", fontSize: "0.62rem", letterSpacing: "0.14em", color: "var(--accent-coral)", textTransform: "uppercase" }}>
                      Bestseller · {aestura.brand}
                    </small>
                    <strong style={{ fontSize: "0.82rem", display: "block", lineHeight: 1.2 }}>
                      ATOBARRIER 365 Hydro Cream
                    </strong>
                    <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--accent-champagne)" }}>
                      {formatMnt(aestura.price)}
                    </span>
                  </div>
                  <Sparkles size={16} color="var(--accent-champagne)" />
                </motion.button>
              )}

              <div className="diorama-seal">
                100% Original · Since 2019
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
