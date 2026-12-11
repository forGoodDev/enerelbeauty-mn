import Link from "next/link";
import { BRANDS } from "@/lib/catalog";

export function BrandConstellation() {
  const topBrands = BRANDS.slice(0, 18);

  return (
    <div className="brand-marquee-band" aria-label="Албан ёсны K-Beauty брэндүүд">
      <div className="brand-marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} style={{ display: "flex", gap: "0.85rem", alignItems: "center" }}>
            {topBrands.map((b) => (
              <Link
                key={`${dup}-${b.name}`}
                href={`/catalog?brand=${encodeURIComponent(b.name)}`}
                className="brand-pill-link"
              >
                <span>{b.name}</span>
                <span style={{ opacity: 0.7, fontSize: "0.68rem" }}>({b.count})</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
