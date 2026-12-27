import type { Metadata } from "next";
import Link from "next/link";
import {
  CATEGORIES,
  COLLECTIONS,
  categoryCover,
  productsByCompat,
  productsInCategory,
} from "@/data/catalog";
import { PageHero } from "@/components/Section";
import { ProductImage } from "@/components/ProductImage";

export const metadata: Metadata = {
  title: "الأقسام والتصنيفات",
  description: "أقسام متجر الجملة اكسورات موبايل: كيبلات، شواحن، سماعات، حوامل، مكبرات صوت، محولات، ساعات ذكية، شبكات وكاميرات.",
  alternates: { canonical: "/categories" },
};

export default function CategoriesPage() {
  return (
    <>
      <PageHero title="الأقسام والتصنيفات" subtitle="اختر القسم لتشاهد المنتجات الفعلية المتوفرة فيه بصورها." />
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const items = productsInCategory(c.slug);
            const thumbs = items.slice(0, 3).map((p) => p.images[0]);
            return (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  <ProductImage id={categoryCover(c.slug)} alt={c.name} className="transition duration-500 group-hover:scale-105" sizes="(max-width:640px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-extrabold text-slate-900">{c.name}</h2>
                    <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                      {items.length} منتج
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-7 text-slate-500">{c.description}</p>
                  <div className="mt-4 flex gap-2">
                    {thumbs.map((id) => (
                      <span key={id} className="relative h-14 w-14 overflow-hidden rounded-lg bg-slate-100">
                        <ProductImage id={id} alt="" sizes="56px" />
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className="mb-5 mt-14 text-2xl font-extrabold">حسب نوع الجهاز</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {COLLECTIONS.map((col) => {
            const items = productsByCompat(col.slug);
            return (
              <Link
                key={col.slug}
                href={`/products?compat=${col.slug}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-lg"
              >
                <div className="flex -space-x-3 space-x-reverse">
                  {items.slice(0, 3).map((p) => (
                    <span key={p.slug} className="relative h-16 w-16 overflow-hidden rounded-xl border-2 border-white bg-slate-100">
                      <ProductImage id={p.images[0]} alt="" sizes="64px" />
                    </span>
                  ))}
                </div>
                <div>
                  <h3 className="font-extrabold">{col.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {items.length} منتج — {col.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
