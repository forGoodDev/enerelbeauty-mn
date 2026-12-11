"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, CheckCircle2, Layers, MessageCircle, Send, X } from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

type TabKey = "chat" | "visit" | "order";

const FAQS = [
  {
    q: "100% оригнал уу?",
    a: "Тийм! ENEREL BEAUTY нь 2019 оноос хойш БНСУ-ын шилдэг 50+ Clean Beauty брэндийг хадгалалт, тээвэрлэлтийн өндөр горимын дагуу албан ёсоор оруулж ирдэг.",
  },
  {
    q: "Хүргэлт хэдэн цагт?",
    a: "18:00 цагаас өмнө баталгаажсан захиалга маргааш нь, 18:00-с хойшхи захиалга 48 цагийн дотор хүргэгдэнэ. Орон нутагт унаанд тавьж өгнө.",
  },
  {
    q: "StorePay / PocketZero?",
    a: "StorePay болон Pocket Zero 0% хүүтэй 4 хувааж төлөх боломжтой (BNPL хүргэлтийн төлбөр 8,000₮).",
  },
];

export function BeautyAdvisorWidget() {
  const { advisorOpen, setAdvisorOpen } = useStore();
  const [tab, setTab] = useState<TabKey>("chat");
  const [msgs, setMsgs] = useState<Array<{ from: "bot" | "user"; text: string }>>([
    {
      from: "bot",
      text: "Сайн байна уу? ENEREL BEAUTY арьс арчилгааны зөвлөх байна. Арьсны төрөл, бүтээгдэхүүн сонголтоор асуугаарай!",
    },
  ]);
  const [input, setInput] = useState("");
  const [phone, setPhone] = useState("");
  const [slot, setSlot] = useState("Маргааш · 14:00");
  const [booked, setBooked] = useState(false);

  const sendMsg = (e: FormEvent) => {
    e.preventDefault();
    const txt = input.trim();
    if (!txt) return;
    setMsgs((p) => [
      ...p,
      { from: "user", text: txt },
      {
        from: "bot",
        text: `Хүсэлтийг хүлээн авлаа! Манай гоо сайхны зөвлөх удахгүй хариулах эсвэл ${STORE.phone} дугаараар шууд холбогдоорой.`,
      },
    ]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {advisorOpen && (
          <motion.div
            className="advisor-panel"
            role="dialog"
            aria-label="ENEREL BEAUTY зөвлөх"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.9rem 1.05rem", background: "var(--bg-boutique)", color: "var(--ink-light)", borderBottom: "1px solid var(--border-boutique)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <span className="brand-crest" style={{ width: "36px", height: "36px" }}>
                  <Image src={STORE.logo} alt="EB" width={36} height={36} style={{ objectFit: "cover" }} />
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: "0.84rem" }}>ENEREL BEAUTY ЗӨВЛӨХ</strong>
                  <span style={{ fontSize: "0.68rem", color: "var(--accent-champagne)" }}>
                    {STORE.addressShort} · {STORE.hours}
                  </span>
                </div>
              </div>
              <button type="button" onClick={() => setAdvisorOpen(false)} style={{ background: "transparent", border: "none", color: "var(--ink-light)", cursor: "pointer" }} aria-label="Хаах">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
              {[
                { id: "chat" as const, icon: MessageCircle, label: "Зөвлөгөө" },
                { id: "visit" as const, icon: Calendar, label: "Цаг авах" },
                { id: "order" as const, icon: Layers, label: "Дараалал" },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.3rem",
                      padding: "0.65rem 0.3rem",
                      border: "none",
                      borderBottom: tab === t.id ? "2px solid var(--accent-crimson)" : "2px solid transparent",
                      background: "transparent",
                      fontSize: "0.73rem",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    <Icon size={13} /> {t.label}
                  </button>
                );
              })}
            </div>

            {tab === "chat" && (
              <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: "330px" }}>
                <div style={{ flex: 1, overflowY: "auto", padding: "0.9rem", display: "grid", gap: "0.6rem", alignContent: "start" }}>
                  {msgs.map((m, i) => (
                    <div
                      key={`${m.from}-${i}`}
                      style={{
                        justifySelf: m.from === "user" ? "end" : "start",
                        maxWidth: "86%",
                        padding: "0.65rem 0.85rem",
                        borderRadius: "10px",
                        fontSize: "0.8rem",
                        background: m.from === "user" ? "var(--bg-boutique)" : "var(--bg-canvas)",
                        color: m.from === "user" ? "var(--ink-light)" : "var(--ink-primary)",
                      }}
                    >
                      {m.text}
                    </div>
                  ))}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {FAQS.map((f) => (
                      <button
                        key={f.q}
                        type="button"
                        className="filter-chip"
                        style={{ fontSize: "0.68rem", padding: "0.3rem 0.65rem" }}
                        onClick={() =>
                          setMsgs((p) => [...p, { from: "user", text: f.q }, { from: "bot", text: f.a }])
                        }
                      >
                        {f.q}
                      </button>
                    ))}
                  </div>
                </div>
                <form onSubmit={sendMsg} style={{ display: "flex", gap: "0.45rem", padding: "0.7rem", borderTop: "1px solid var(--border-subtle)" }}>
                  <input className="field-input" style={{ minHeight: "38px", fontSize: "0.8rem" }} placeholder="Асуултаа бичнэ үү..." value={input} onChange={(e) => setInput(e.target.value)} />
                  <button type="submit" className="btn btn-dark" style={{ minHeight: "38px", padding: "0 0.85rem" }} aria-label="Илгээх">
                    <Send size={14} />
                  </button>
                </form>
              </div>
            )}

            {tab === "visit" && (
              <div style={{ padding: "1.1rem", display: "grid", gap: "0.8rem" }}>
                <strong style={{ fontSize: "0.9rem" }}>{STORE.address} — Арьсны зөвлөгөө</strong>
                {booked ? (
                  <div style={{ padding: "0.95rem", background: "var(--bg-canvas)", borderRadius: "10px", fontSize: "0.84rem" }}>
                    <strong style={{ color: "var(--status-ok)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      <CheckCircle2 size={16} /> Цаг бүртгэгдлээ ({slot})
                    </strong>
                    <span>Утас: {phone}</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (phone.trim()) setBooked(true);
                    }}
                    style={{ display: "grid", gap: "0.7rem" }}
                  >
                    <select className="field-select" value={slot} onChange={(e) => setSlot(e.target.value)}>
                      <option value="Өнөөдөр · 16:00">Өнөөдөр · 16:00</option>
                      <option value="Маргааш · 14:00">Маргааш · 14:00</option>
                      <option value="Маргааш · 18:00">Маргааш · 18:00</option>
                    </select>
                    <input required className="field-input" placeholder="Утасны дугаар *" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <button type="submit" className="btn btn-dark">Цаг захиалах</button>
                  </form>
                )}
              </div>
            )}

            {tab === "order" && (
              <div style={{ padding: "1.05rem", display: "grid", gap: "0.55rem", fontSize: "0.82rem" }}>
                <strong>Солонгос Clean Beauty хэрэглэх дараалал:</strong>
                {[
                  "01. Цэвэрлэгээний ойл → Хөөсөн саван",
                  "02. Тонер / Падь (pH тэнцвэржүүлэх)",
                  "03. Эссэнс → Сэрүм / Ампул (Асуудалд чиглэсэн)",
                  "04. Зовхины тос → Чийгшүүлэх тос",
                  "05. Өглөө: Нарны тос SPF50+ (Заавал!)",
                ].map((line) => (
                  <div key={line} style={{ padding: "0.5rem 0.7rem", background: "var(--bg-canvas)", borderRadius: "8px" }}>
                    {line}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="advisor-fab"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setAdvisorOpen(!advisorOpen)}
        aria-label="ENEREL BEAUTY зөвлөх"
      >
        <span className="brand-crest" style={{ width: "32px", height: "32px" }}>
          <Image src={STORE.logo} alt="EB" width={32} height={32} style={{ objectFit: "cover" }} />
        </span>
        <span>{advisorOpen ? "Хаах" : "Зөвлөх"}</span>
      </motion.button>
    </>
  );
}
