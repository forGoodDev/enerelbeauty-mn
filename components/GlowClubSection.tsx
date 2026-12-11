"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Gift, Sparkles } from "lucide-react";

export function GlowClubSection() {
  const [contact, setContact] = useState("");
  const [joined, setJoined] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setJoined(true);
  };

  return (
    <section className="section-block boutique-dark" aria-labelledby="club-heading">
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "2rem",
            alignItems: "center",
            padding: "clamp(1.8rem, 4vw, 3.2rem)",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--border-boutique)",
            borderRadius: "var(--radius-lg)",
            backdropFilter: "blur(16px)",
          }}
        >
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-champagne)" }}>
              ENEREL Glow Club · VIP Гишүүнчлэл
            </span>
            <h2 id="club-heading" className="section-title" style={{ marginTop: "0.5rem" }}>
              Сөүлээс шинээр ирэх бүрийг түрүүлж захиалаад, 5% оноо цуглуул
            </h2>
            <p style={{ margin: "0.8rem 0 0", color: "var(--ink-light-muted)", fontSize: "0.94rem", maxWidth: "52ch" }}>
              Бүртгүүлсэн гишүүд анхны захиалгад тусгай хөнгөлөлт, 180,000₮+ захиалгад
              үнэгүй К-Beauty sample pouch болон шинэ ирэлтийн мэдэгдэл авна.
            </p>
          </div>

          <div>
            {joined ? (
              <div
                style={{
                  padding: "1.35rem",
                  background: "rgba(244, 208, 155, 0.12)",
                  border: "1px solid var(--accent-champagne)",
                  borderRadius: "12px",
                  display: "grid",
                  gap: "0.5rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--accent-champagne)" }}>
                  <CheckCircle2 size={20} />
                  <strong>ENEREL Glow Club бүртгэл амжилттай!</strong>
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--ink-light-muted)" }}>
                  <strong style={{ color: "var(--ink-light)" }}>{contact}</strong> хаягт урилга
                  бүртгэгдлээ. Анхны захиалгын код:{" "}
                  <strong style={{ color: "var(--accent-champagne)", letterSpacing: "0.14em" }}>
                    ENEREL10
                  </strong>
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} style={{ display: "grid", gap: "0.8rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
                  <input
                    required
                    type="text"
                    className="field-input"
                    style={{
                      flex: "1 1 220px",
                      background: "rgba(255, 255, 255, 0.08)",
                      borderColor: "var(--border-boutique)",
                      color: "var(--ink-light)",
                    }}
                    placeholder="Утасны дугаар эсвэл имэйл..."
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                  />
                  <button type="submit" className="btn btn-foil">
                    <Sparkles size={15} /> Нэгдэх
                  </button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.9rem", fontSize: "0.76rem", color: "var(--ink-light-muted)" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <Gift size={13} color="var(--accent-champagne)" /> Анхны захиалгад -10%
                  </span>
                  <span>· 5% Glow оноо</span>
                  <span>· Үнэгүй Sample Pouch</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
