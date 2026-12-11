import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getRelatedProducts, PRODUCTS } from "@/lib/catalog";
import { formatMnt, getEffectivePrice } from "@/lib/store";
import { ProductDetailView } from "@/components/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) return { title: "Бүтээгдэхүүн олдсонгүй" };
  const price = formatMnt(getEffectivePrice(product.price, product.salePrice));
  return {
    title: `${product.name} (${price})`,
    description: product.shortDescription || `${product.name} — ENEREL BEAUTY`,
    openGraph: {
      title: product.name,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  return <ProductDetailView product={product} related={related} />;
}
