import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProductsByBrand } from "@/lib/catalog";
import { STORE } from "@/lib/store";
import { ProductCard } from "./ProductCard";

export function EditorialSpotlight() {
  const aesturaItems = getProductsByBrand("AESTURA", 4);
  const maggieItems = getProductsByBrand("MAGGIE", 4);

  return (
    <section id="editorial" className="section-block alt" aria-labelledby="editorial-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Dermatology &amp; Couture Highlights</span>
            <h2 id="editorial-heading" className="section-title">
              AESTURA 365 &amp; MAGGIE Collection
            </h2>
          </div>
          <Link href="/catalog?brand=AESTURA" className="btn btn-dark">
            Бүх AESTURA загвар <ArrowRight size={15} />
          </Link>
        </div>

        <div className="spotlight-cinema">
          <div className="spotlight-aestura-frame">
            <Image
              src={STORE.campaignAestura}
              alt="AESTURA ATOBARRIER 365 — Шинэ үеийн арьс арчилгаа"
              fill
              sizes="(max-width: 1380px) 100vw, 1340px"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>

        <div className="product-grid" style={{ marginBottom: "3.2rem" }}>
          {aesturaItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="section-head" style={{ marginBottom: "1.6rem" }}>
          <div>
            <span className="eyebrow">Signature Exclusive · 33 Products</span>
            <h3 className="section-title">MAGGIE BRAND Collection II</h3>
          </div>
          <Link href="/catalog?brand=MAGGIE%20BRAND" className="btn btn-outline">
            Бүх MAGGIE BRAND <ArrowRight size={15} />
          </Link>
        </div>

        <div className="product-grid">
          {maggieItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
