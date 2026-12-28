import type { Metadata } from "next";
import { PRODUCTS } from "@/data/catalog";
import { ProductExplorer } from "@/components/ProductExplorer";
import { PageHero } from "@/components/Section";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "جميع المنتجات",
  description: "تصفح جميع منتجات الجملة اكسورات موبايل: كيبلات، شواحن، سماعات، حوامل، ساعات ذكية وأكثر. ابحث وصفِّ حسب التصنيف والنوع.",
  alternates: { canonical: "/products" },
};

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export default async function ProductsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const initial = {
    q: one(sp.q),
    category: one(sp.category),
    type: one(sp.type),
    compat: one(sp.compat),
    available: one(sp.available) === "1",
    min: one(sp.min),
    max: one(sp.max),
    sort: one(sp.sort),
  };
  return (
    <>
      <PageHero title="جميع المنتجات" subtitle={`${PRODUCTS.length} منتجاً — ابحث بالاسم أو صفِّ حسب التصنيف ونوع المنتج.`} />
      <div className="mx-auto max-w-7xl px-4 mt-6">
        <BackButton />
      </div>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <ProductExplorer key={JSON.stringify(initial)} products={PRODUCTS} initial={initial} />
      </div>
    </>
  );
}
