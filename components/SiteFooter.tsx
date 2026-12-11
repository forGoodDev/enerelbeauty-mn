import Image from "next/image";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { STORE } from "@/lib/store";
import { CATEGORIES } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
              <span className="brand-crest">
                <Image
                  src={STORE.logo}
                  alt="ENEREL BEAUTY лого"
                  width={46}
                  height={46}
                  style={{ objectFit: "cover" }}
                />
              </span>
              <div>
                <strong className="display-font" style={{ fontSize: "1.4rem", letterSpacing: "0.12em" }}>
                  ENEREL BEAUTY
                </strong>
                <div style={{ fontSize: "0.66rem", letterSpacing: "0.22em", color: "var(--accent-champagne)" }}>
                  CLEAN K-BEAUTY · SINCE 2019
                </div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--ink-light-muted)", maxWidth: "36ch" }}>
              {STORE.taglineMn}
            </p>
          </div>

          <div>
            <h3 className="footer-title">Ангилал</h3>
            <ul className="footer-list">
              {CATEGORIES.slice(0, 7).map((c) => (
                <li key={c.id}>
                  <Link href={`/catalog?category=${c.id}`}>
                    {c.name} ({c.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Хүргэлт &amp; Төлбөр</h3>
            <ul className="footer-list">
              <li>{STORE.deliveryRule}</li>
              <li>{STORE.bnplRule}</li>
              <li>{STORE.returnRule}</li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Дэлгүүрийн хаяг</h3>
            <ul className="footer-list">
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start" }}>
                <MapPin size={15} color="var(--accent-champagne)" style={{ flexShrink: 0, marginTop: "3px" }} />
                <span>{STORE.address}</span>
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Clock size={15} color="var(--accent-champagne)" /> {STORE.hours}
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Phone size={15} color="var(--accent-champagne)" />
                <a href={STORE.phoneHref}>{STORE.phone}</a>
              </li>
              <li style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <Mail size={15} color="var(--accent-champagne)" />
                <a href={`mailto:${STORE.email}`}>{STORE.email}</a>
              </li>
              <li style={{ display: "flex", gap: "1rem", paddingTop: "0.4rem" }}>
                <a
                  href={STORE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-champagne)" }}
                >
                  Instagram <ExternalLink size={13} />
                </a>
                <a
                  href={STORE.facebook}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.3rem", color: "var(--accent-champagne)" }}
                >
                  Facebook <ExternalLink size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2019–2026 ENEREL BEAUTY · {STORE.addressShort}</span>
          <span>100% Original Korean Clean Beauty</span>
        </div>
      </div>
    </footer>
  );
}
