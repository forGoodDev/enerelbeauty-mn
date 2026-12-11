"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Moon, ShoppingBag, Sun } from "lucide-react";
import { STORE } from "@/lib/store";
import { useStore } from "@/context/StoreContext";

const NAV_ITEMS = [
  { href: "/", label: "Нүүр" },
  { href: "/catalog", label: "Бүх 431 бараа" },
  { href: "/#routine-3d", label: "3D Рутин · -12%" },
  { href: "/#editorial", label: "AESTURA & MAGGIE" },
  { href: "/catalog?sale=1", label: "Хямдрал" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme, cartCount, wishlistIds, setCartOpen } = useStore();

  return (
    <>
      <div className="top-ribbon">
        <div className="container top-ribbon-inner">
          <span>
            <strong>3+ РУТИН БАГЦ -12%</strong> · <strong>STOREPAY / POCKET ZERO 0%</strong> · 5% GLOW ОНОО
          </span>
          <span className="hide-sm">
            18:00 ӨМНӨХ ЗАХИАЛГА МАРГААШ НЬ ХҮРГЭГДЭНЭ · {STORE.addressShort}
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-row">
            <Link href="/" className="brand-lockup" aria-label="ENEREL BEAUTY нүүр">
              <span className="brand-crest">
                <Image
                  src={STORE.logo}
                  alt="ENEREL BEAUTY лого"
                  width={46}
                  height={46}
                  style={{ objectFit: "cover" }}
                  priority
                />
              </span>
              <span className="brand-words">
                <strong>ENEREL BEAUTY</strong>
                <span>Seoul Clean Beauty · Since 2019</span>
              </span>
            </Link>

            <nav className="nav-links" aria-label="Үндсэн цэс">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : item.href === "/catalog" && pathname === "/catalog";
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link${active ? " active" : ""}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="glass-pill"
                onClick={toggleTheme}
                aria-label={theme === "day" ? "Шөнийн горим" : "Өдрийн горим"}
              >
                {theme === "day" ? <Moon size={15} /> : <Sun size={15} />}
                <span>{theme === "day" ? "Шөнө" : "Өдөр"}</span>
              </button>

              <Link
                href="/catalog?wishlist=1"
                className="glass-pill"
                aria-label={`Хадгалсан (${wishlistIds.length})`}
              >
                <Heart size={15} />
                {wishlistIds.length > 0 && (
                  <span className="pill-badge">{wishlistIds.length}</span>
                )}
              </Link>

              <button
                type="button"
                className="glass-pill cta"
                onClick={() => setCartOpen(true)}
                aria-label={`Сагс (${cartCount})`}
              >
                <ShoppingBag size={15} />
                <span>Сагс</span>
                {cartCount > 0 && <span className="pill-badge">{cartCount}</span>}
              </button>
            </div>
          </div>

          <nav className="mobile-strip" aria-label="Гар утасны цэс">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                style={{ whiteSpace: "nowrap" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
}
