import rawCatalog from "@/data/catalog.json";

export interface ProductOption {
  title: string;
  values: string[];
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  sku: string;
  brand: string;
  price: number;
  salePrice: number | null;
  stock: number;
  hasInventory: boolean;
  inStock: boolean;
  categoryId: number | null;
  categoryName: string;
  categoryIds: number[];
  skinTypes: string[];
  skinConcerns: string[];
  shortDescription: string;
  images: string[];
  options: ProductOption[];
  featured: boolean;
  bestseller: boolean;
  createdAt: string | null;
}

export interface CategoryItem {
  id: number;
  name: string;
  slug: string;
  image?: string | null;
  count: number;
}

export interface BrandItem {
  name: string;
  slug: string;
  count: number;
}

export interface CatalogStats {
  totalProducts: number;
  inStockProducts: number;
  outOfStockProducts: number;
  totalStockUnits: number;
  onSaleProducts: number;
  bestsellerCount: number;
  brandCount: number;
  categoryCount: number;
}

interface CatalogData {
  importedAt: string;
  source: string;
  stats: CatalogStats;
  categories: CategoryItem[];
  skinTypes: CategoryItem[];
  skinConcerns: CategoryItem[];
  brands: BrandItem[];
  products: Product[];
}

const catalog = rawCatalog as CatalogData;

export const CATALOG_STATS: CatalogStats = catalog.stats;
export const CATEGORIES: CategoryItem[] = catalog.categories;
export const SKIN_TYPES: CategoryItem[] = catalog.skinTypes;
export const SKIN_CONCERNS: CategoryItem[] = catalog.skinConcerns;
export const BRANDS: BrandItem[] = catalog.brands;
export const PRODUCTS: Product[] = catalog.products;

export function getProductById(id: number): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByBrand(brandName: string, limit = 4): Product[] {
  const needle = brandName.toLowerCase();
  return PRODUCTS.filter(
    (p) => p.inStock && p.brand.toLowerCase().includes(needle),
  ).slice(0, limit);
}

export function getRoutineStepCandidates(
  categoryId: number,
  skinTypeName: string,
): Product[] {
  const inCat = PRODUCTS.filter(
    (p) => p.inStock && p.categoryIds.includes(categoryId),
  );
  const matchedSkin = inCat.filter((p) =>
    p.skinTypes.some((s) => s === skinTypeName),
  );
  return matchedSkin.length >= 2 ? matchedSkin.slice(0, 6) : inCat.slice(0, 6);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameBrandOrCat = PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.inStock &&
      (p.categoryId === product.categoryId || p.brand === product.brand),
  );
  return sameBrandOrCat.slice(0, limit);
}
