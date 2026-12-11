"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, QrCode, Receipt, Store, Truck, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMnt, formatQuarterSplit, STORE } from "@/lib/store";

type ShipMethod = "ub" | "rural" | "pickup";
type PayMethod = "qpay" | "storepay" | "pocketzero";

interface DemoOrder {
  code: string;
  name: string;
  phone: string;
  shipLabel: string;
  payLabel: string;
  total: number;
  points: number;
}

export function DemoCheckoutModal() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    routineDiscount,
    glowPointsEarned,
    checkoutOpen,
    setCheckoutOpen,
    clearCart,
  } = useStore();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [ship, setShip] = useState<ShipMethod>("ub");
  const [pay, setPay] = useState<PayMethod>("qpay");
  const [order, setOrder] = useState<DemoOrder | null>(null);

  const net = Math.max(0, cartSubtotal - routineDiscount);
  const isBnpl = pay === "storepay" || pay === "pocketzero";
  const shipFee =
    ship === "pickup"
      ? 0
      : isBnpl
        ? STORE.bnplDeliveryFee
        : net >= STORE.freeDeliveryThreshold
          ? 0
          : STORE.deliveryFee;
  const grandTotal = net + shipFee;

  const close = () => {
    setCheckoutOpen(false);
    setOrder(null);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const seed = (grandTotal + cartCount * 83 + phone.replace(/\D/g, "").length * 17) % 8999;
    setOrder({
      code: `EB-DEMO-${1000 + seed}`,
      name: name.trim(),
      phone: phone.trim(),
      shipLabel:
        ship === "pickup"
          ? `${STORE.addressShort} (Салбараас авах)`
          : ship === "rural"
            ? `Орон нутаг унаанд тавих (${address.trim()})`
            : `УБ хүргэлт: ${address.trim()}`,
      payLabel:
        pay === "qpay"
          ? "QPay (Демо)"
          : pay === "storepay"
            ? `StorePay 4 × ${formatQuarterSplit(grandTotal)} (Демо)`
            : `Pocket Zero 4 × ${formatQuarterSplit(grandTotal)} (Демо)`,
      total: grandTotal,
      points: glowPointsEarned,
    });
    clearCart();
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          className="overlay-backdrop centered"
          role="dialog"
          aria-modal="true"
          aria-label="Туршилтын захиалга"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <motion.div
            className="modal-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "1.15rem 1.4rem",
                background: "var(--bg-boutique)",
                color: "var(--ink-light)",
                borderBottom: "1px solid var(--border-boutique)",
              }}
            >
              <div>
                <small style={{ display: "block", fontSize: "0.66rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent-champagne)" }}>
                  DEMO / СИМУЛЯЦИ · Бодит төлбөр татагдахгүй
                </small>
                <strong className="display-font" style={{ fontSize: "1.35rem" }}>
                  ENEREL BEAUTY — Захиалга шалгах
                </strong>
              </div>
              <button type="button" onClick={close} className="glass-pill" style={{ height: "34px", padding: "0 0.55rem" }} aria-label="Хаах">
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "1.35rem" }}>
              {order ? (
                <div style={{ display: "grid", gap: "1rem" }}>
                  <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", padding: "1rem", background: "var(--bg-elevated)", borderRadius: "10px" }}>
                    <CheckCircle2 size={28} color="var(--status-ok)" />
                    <div>
                      <strong style={{ display: "block" }}>Туршилтын захиалга үүслээ: {order.code}</strong>
                      <span style={{ fontSize: "0.8rem", color: "var(--ink-secondary)" }}>
                        QPay / eBarimt болон хүргэлтийн урсгалын урьдчилсан демо.
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "0.45rem", fontSize: "0.86rem", padding: "1rem", background: "var(--bg-canvas)", borderRadius: "10px" }}>
                    <div>Захиалагч: <strong>{order.name} ({order.phone})</strong></div>
                    <div>Хүргэлт: <strong>{order.shipLabel}</strong></div>
                    <div>Төлбөр: <strong>{order.payLabel}</strong></div>
                    <div>Нийт дүн: <strong>{formatMnt(order.total)}</strong></div>
                    <div>Glow Club оноо: <strong style={{ color: "var(--accent-crimson)" }}>+{formatMnt(order.points)}</strong></div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", fontSize: "0.8rem" }}>
                    <div style={{ padding: "0.9rem", background: "var(--bg-boutique)", color: "var(--ink-light)", borderRadius: "10px", textAlign: "center" }}>
                      <QrCode size={38} color="var(--accent-champagne)" style={{ margin: "0 auto 0.35rem" }} />
                      <strong>QPay QR (Демо)</strong>
                    </div>
                    <div style={{ padding: "0.9rem", background: "var(--bg-boutique)", color: "var(--ink-light)", borderRadius: "10px", textAlign: "center" }}>
                      <Receipt size={38} color="var(--accent-champagne)" style={{ margin: "0 auto 0.35rem" }} />
                      <strong>eBarimt (Демо)</strong>
                    </div>
                  </div>
                  <button type="button" className="btn btn-dark" onClick={close}>
                    Дэлгүүр рүү буцах
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <p style={{ margin: 0 }}>Сагсанд бүтээгдэхүүн нэмсний дараа туршилтын захиалга үүсгэнэ үү.</p>
              ) : (
                <form onSubmit={submit} style={{ display: "grid", gap: "0.95rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                    <button type="button" className={`filter-chip${ship === "ub" ? " active" : ""}`} onClick={() => setShip("ub")}>
                      <Truck size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> УБ (24–48ц)
                    </button>
                    <button type="button" className={`filter-chip${ship === "rural" ? " active" : ""}`} onClick={() => setShip("rural")}>
                      Орон нутаг
                    </button>
                    <button type="button" className={`filter-chip${ship === "pickup" ? " active" : ""}`} onClick={() => setShip("pickup")}>
                      <Store size={13} style={{ display: "inline", verticalAlign: "-2px" }} /> Paragon 4F
                    </button>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
                    <input required className="field-input" placeholder="Таны нэр *" value={name} onChange={(e) => setName(e.target.value)} />
                    <input required className="field-input" placeholder="Утасны дугаар *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>

                  {ship !== "pickup" && (
                    <input
                      required
                      className="field-input"
                      placeholder={
                        ship === "rural"
                          ? "Аймаг, сум болон унааны мэдээлэл *"
                          : "Дүүрэг, хороо, байр, орц, тоот *"
                      }
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  )}

                  <div>
                    <div style={{ fontSize: "0.76rem", fontWeight: 700, marginBottom: "0.4rem" }}>Төлбөрийн хэлбэр (Демо)</div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                      <button type="button" className={`filter-chip${pay === "qpay" ? " active" : ""}`} onClick={() => setPay("qpay")}>
                        QPay
                      </button>
                      <button type="button" className={`filter-chip${pay === "storepay" ? " active" : ""}`} onClick={() => setPay("storepay")}>
                        StorePay 0%
                      </button>
                      <button type="button" className={`filter-chip${pay === "pocketzero" ? " active" : ""}`} onClick={() => setPay("pocketzero")}>
                        Pocket Zero
                      </button>
                    </div>
                  </div>

                  <div style={{ padding: "0.9rem 1rem", background: "var(--bg-elevated)", borderRadius: "10px", display: "grid", gap: "0.35rem", fontSize: "0.86rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Бараа ({cartCount} ш)</span>
                      <span>{formatMnt(cartSubtotal)}</span>
                    </div>
                    {routineDiscount > 0 && (
                      <div style={{ display: "flex", justifyContent: "space-between", color: "var(--status-ok)", fontWeight: 700 }}>
                        <span>Рутин хөнгөлөлт</span>
                        <span>-{formatMnt(routineDiscount)}</span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span>Хүргэлт {isBnpl && ship !== "pickup" ? "(BNPL)" : ""}</span>
                      <span>{shipFee === 0 ? "Үнэгүй" : formatMnt(shipFee)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.04rem", paddingTop: "0.35rem", borderTop: "1px solid var(--border-subtle)" }}>
                      <span>Нийт дүн (Демо)</span>
                      <span>{formatMnt(grandTotal)}</span>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-dark" style={{ width: "100%" }}>
                    Туршилтын захиалга баталгаажуулах (Демо)
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
