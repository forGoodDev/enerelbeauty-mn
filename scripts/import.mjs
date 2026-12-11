import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const BASE_URL = "https://enerelbeauty.mn";
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT_FILE = path.join(ROOT, "data", "catalog.json");

function cleanText(text) {
  if (!text) return "";
  return String(text)
    .normalize("NFKC")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function slugify(text) {
  return cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04ff]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function fetchNextData(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);
  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!match) throw new Error(`No __NEXT_DATA__ found at ${url}`);
  return JSON.parse(match[1]).props.pageProps;
}

function parseMoney(value) {
  if (value === null || value === undefined || value === "") return null;
  const num = Math.round(Number(value));
  return Number.isFinite(num) && num > 0 ? num : null;
}

function parseImages(rawImages, fallbackImage) {
  const urls = [];
  const pushUrl = (u) => {
    if (typeof u === "string" && u.startsWith("https://cdn.zochil.shop/")) {
      urls.push(u);
    }
  };
  if (typeof rawImages === "string" && rawImages.trim().startsWith("[")) {
    try {
      const parsed = JSON.parse(rawImages);
      for (const entry of parsed) pushUrl(typeof entry === "string" ? entry : entry?.url);
    } catch {
      // ignore invalid json
    }
  } else if (Array.isArray(rawImages)) {
    for (const entry of rawImages) pushUrl(typeof entry === "string" ? entry : entry?.url);
  }
  if (urls.length === 0) pushUrl(fallbackImage);
  return [...new Set(urls)];
}

async function run() {
  console.log("Fetching ENEREL BEAUTY catalog from enerelbeauty.mn...");
  const firstPage = await fetchNextData(`${BASE_URL}/products?page=1`);

  const shop = firstPage.shop ?? {};
  const rawCategories = Array.isArray(firstPage.categories) ? firstPage.categories : [];
  const rawBrands = Array.isArray(firstPage.brands) ? firstPage.brands : [];
  const bestsellerIds = new Set(
    (Array.isArray(firstPage.bestsellerIds) ? firstPage.bestsellerIds : []).map((id) => Number(id)),
  );
  const totalCount = Number(firstPage.totalCount || 0);
  const perPage = Math.max(1, (firstPage.products || []).length);
  const totalPages = Math.min(40, Math.ceil(totalCount / perPage) || 20);

  const productsById = new Map();
  const ingest = (items) => {
    let added = 0;
    for (const p of items || []) {
      if (!p || typeof p.id !== "number") continue;
      if (!productsById.has(p.id)) {
        productsById.set(p.id, p);
        added += 1;
      }
    }
    return added;
  };

  ingest(firstPage.products);
  console.log(`Page 1/${totalPages}: ${firstPage.products?.length ?? 0} items`);

  // Fetch remaining pages in small concurrent batches of 4
  const pageNums = [];
  for (let p = 2; p <= totalPages; p += 1) pageNums.push(p);

  for (let i = 0; i < pageNums.length; i += 4) {
    const batch = pageNums.slice(i, i + 4);
    const results = await Promise.all(
      batch.map(async (pageNum) => {
        const data = await fetchNextData(`${BASE_URL}/products?page=${pageNum}`);
        return { pageNum, items: data.products || [] };
      }),
    );
    for (const r of results) {
      const added = ingest(r.items);
      console.log(`Page ${r.pageNum}/${totalPages}: ${r.items.length} items (${added} new)`);
    }
  }

  // Build category, skin-type, skin-concern, and brand lookup maps
  const brandById = new Map();
  const brandNames = [];
  for (const b of rawBrands) {
    const name = cleanText(b?.name || b);
    if (!name) continue;
    if (b?.id) brandById.set(b.id, name);
    if (!brandNames.includes(name)) brandNames.push(name);
  }

  const categoryById = new Map();
  const skinTypes = [];
  const skinConcerns = [];
  const brandCategoryChildren = new Map();
  const routineCategories = [];

  const SKIP_TOP_IDS = new Set([110548, 108538, 108539, 108559]); // "БҮХ", "БРЭНД", "АРЬСНЫ ТӨРӨЛ", "АРЬСНЫ АСУУДАЛ"

  for (const cat of rawCategories) {
    if (!cat || cat.status === "disabled") continue;
    const name = cleanText(cat.name);
    categoryById.set(cat.id, { id: cat.id, name, parentId: null });

    const children = Array.isArray(cat.children) ? cat.children : [];
    for (const ch of children) {
      if (!ch || ch.status === "disabled") continue;
      const chName = cleanText(ch.name);
      categoryById.set(ch.id, { id: ch.id, name: chName, parentId: cat.id });
      if (cat.id === 108539) {
        skinTypes.push({ id: ch.id, name: chName, slug: `skin-${ch.id}`, count: 0 });
      } else if (cat.id === 108559) {
        skinConcerns.push({ id: ch.id, name: chName, slug: `concern-${ch.id}`, count: 0 });
      } else if (cat.id === 108538) {
        brandCategoryChildren.set(ch.id, chName);
        if (!brandNames.includes(chName)) brandNames.push(chName);
      }
    }

    if (!SKIP_TOP_IDS.has(cat.id)) {
      routineCategories.push({
        id: cat.id,
        name,
        slug: `cat-${cat.id}`,
        image:
          typeof cat.image === "string" && cat.image.startsWith("https://cdn.zochil.shop/")
            ? cat.image
            : null,
        count: 0,
      });
    }
  }

  const routineCatMap = new Map(routineCategories.map((c) => [c.id, c]));
  const skinTypeMap = new Map(skinTypes.map((c) => [c.id, c]));
  const skinConcernMap = new Map(skinConcerns.map((c) => [c.id, c]));
  const sortedBrandTokens = [...brandNames].sort((a, b) => b.length - a.length);

  const nowMs = Date.now();
  const products = [];
  const brandCounts = new Map();

  for (const raw of productsById.values()) {
    if (raw.status && raw.status !== "enabled") continue;
    const price = parseMoney(raw.price);
    if (!price) continue;

    const images = parseImages(raw.images, raw.image);
    if (images.length === 0) continue;

    const directSale = parseMoney(raw.sale_price);
    const campaignSale = parseMoney(raw.sale_campaign_price);
    const campaignStart = raw.sale_start_at ? Date.parse(raw.sale_start_at) : null;
    const campaignEnd = raw.sale_expire_at ? Date.parse(raw.sale_expire_at) : null;
    const campaignActive =
      campaignSale &&
      campaignSale < price &&
      (!campaignStart || nowMs >= campaignStart) &&
      (!campaignEnd || nowMs <= campaignEnd);
    const activeSale =
      directSale && directSale < price ? directSale : campaignActive ? campaignSale : null;

    const stock =
      typeof raw.total_stock === "number"
        ? Math.max(0, raw.total_stock)
        : typeof raw.stock === "number"
          ? Math.max(0, raw.stock)
          : 0;

    const allCatIds = [
      ...new Set(
        [
          ...(Array.isArray(raw.category_ids) ? raw.category_ids : []),
          ...(Array.isArray(raw.categories) ? raw.categories : []),
          raw.category_id,
        ].filter((id) => typeof id === "number"),
      ),
    ];

    const matchedRoutine = allCatIds
      .map((id) => routineCatMap.get(id))
      .filter(Boolean);
    const primaryCat = matchedRoutine[0] ?? routineCatMap.get(108536) ?? null;
    for (const rc of matchedRoutine) rc.count += 1;

    const matchedSkinTypes = [];
    for (const id of allCatIds) {
      const st = skinTypeMap.get(id);
      if (st) {
        st.count += 1;
        matchedSkinTypes.push(st.name);
      }
    }

    const matchedConcerns = [];
    for (const id of allCatIds) {
      const sc = skinConcernMap.get(id);
      if (sc) {
        sc.count += 1;
        matchedConcerns.push(sc.name);
      }
    }

    // Resolve brand via brand_id, brand category child, or product name prefix
    const cleanName = cleanText(raw.name);
    let brand =
      (raw.brand_id && brandById.get(raw.brand_id)) ||
      allCatIds.map((id) => brandCategoryChildren.get(id)).find(Boolean) ||
      null;
    if (!brand) {
      const upperName = cleanName.toUpperCase();
      brand =
        sortedBrandTokens.find((b) => upperName.includes(b.toUpperCase())) ||
        cleanName.split(" ")[0] ||
        "K-Beauty";
    }
    brandCounts.set(brand, (brandCounts.get(brand) || 0) + 1);

    const options = Array.isArray(raw.all_options)
      ? raw.all_options
          .filter((o) => o && o.title && Array.isArray(o.values) && o.values.length > 0)
          .map((o) => ({
            title: cleanText(o.title),
            values: o.values.map((v) => cleanText(v)).filter(Boolean),
          }))
      : [];

    products.push({
      id: raw.id,
      slug: `${raw.id}-${slugify(cleanName).slice(0, 60)}`,
      name: cleanName,
      sku: cleanText(raw.sku) || `EB-${raw.id}`,
      brand,
      price,
      salePrice: activeSale,
      stock,
      hasInventory: Boolean(raw.has_inventory),
      inStock: !raw.has_inventory || stock > 0,
      categoryId: primaryCat?.id ?? null,
      categoryName: primaryCat?.name ?? "АРЬС АРЧИЛГАА",
      categoryIds: allCatIds,
      skinTypes: matchedSkinTypes,
      skinConcerns: matchedConcerns,
      shortDescription: cleanText(raw.short_description),
      images: images.slice(0, 6),
      options,
      featured: Boolean(raw.featured),
      bestseller: bestsellerIds.has(raw.id),
      createdAt: raw.created_at ?? null,
    });
  }

  products.sort((a, b) => Number(b.bestseller) - Number(a.bestseller) || b.id - a.id);

  const brands = [...brandCounts.entries()]
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const nonEmptyCategories = routineCategories.filter((c) => c.count > 0);
  const nonEmptySkinTypes = skinTypes.filter((c) => c.count > 0);
  const nonEmptyConcerns = skinConcerns.filter((c) => c.count > 0);

  const totalStockUnits = products.reduce((sum, p) => sum + p.stock, 0);
  const inStockCount = products.filter((p) => p.inStock).length;
  const onSaleCount = products.filter((p) => p.salePrice !== null).length;

  const output = {
    importedAt: new Date().toISOString(),
    source: BASE_URL,
    shop: {
      id: shop.id ?? 8807,
      name: cleanText(shop.name || "ENEREL BEAUTY"),
      logo: shop.logo || "https://cdn.zochil.shop/b9a15eef-629a-4653-be6b-1eba7abdafba.png",
      description: cleanText(shop.description || ""),
      phone: cleanText(shop.phone || "80059466"),
      email: cleanText(shop.email || "Enerelbeautystore@gmail.com"),
      address: cleanText(shop.address || ""),
      facebookUrl: shop.facebook_url || "https://www.facebook.com/enerelbeauty",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/enerel_beauty_store/",
      deliveryRule: cleanText(shop.delivery_rule || ""),
      paymentRule: cleanText(shop.payment_rule || ""),
      termsOfService: cleanText(shop.terms_of_service || ""),
    },
    stats: {
      totalProducts: products.length,
      inStockProducts: inStockCount,
      outOfStockProducts: products.length - inStockCount,
      totalStockUnits,
      onSaleProducts: onSaleCount,
      bestsellerCount: products.filter((p) => p.bestseller).length,
      brandCount: brands.length,
      categoryCount: nonEmptyCategories.length,
    },
    categories: nonEmptyCategories,
    skinTypes: nonEmptySkinTypes,
    skinConcerns: nonEmptyConcerns,
    brands,
    products,
  };

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  await writeFile(OUT_FILE, `${JSON.stringify(output, null, 2)}\n`, "utf8");
  console.log("Imported ENEREL BEAUTY catalog:", JSON.stringify(output.stats));
  console.log("Top categories:", nonEmptyCategories.map((c) => `${c.name}(${c.count})`).join(", "));
  console.log("Skin types:", nonEmptySkinTypes.map((c) => `${c.name}(${c.count})`).join(", "));
  console.log("Concerns:", nonEmptyConcerns.map((c) => `${c.name}(${c.count})`).join(", "));
  console.log("Top 12 brands:", brands.slice(0, 12).map((b) => `${b.name}(${b.count})`).join(", "));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
