import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, categoryBySlug, categoryCover, productsInCategory } from "@/data/catalog";
import { ProductExplorer } from "@/components/ProductExplorer";
import { ProductImage } from "@/components/ProductImage";
import { Breadcrumbs } from "@/components/Section";
import { BackButton } from "@/components/BackButton";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBySlug(slug);
  if (!c) return {};
  return {
    title: c.name,
    description: c.description,
    alternates: { canonical: `/category/${c.slug}` },
    openGraph: { images: [`/products/${categoryCover(c.slug)}.webp`] },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categoryBySlug(slug);
  if (!category) notFound();
  const items = productsInCategory(slug);

  return (
    <>
      <Breadcrumbs items={[{ href: "/", label: "الرئيسية" }, { href: "/categories", label: "الأقسام" }, { label: category.name }]} />
      <div className="mx-auto max-w-7xl px-4 mt-6">
        <BackButton />
      </div>
      <section className="mx-auto mt-4 max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-3xl bg-gradient-to-l from-blue-800 to-blue-700 text-white sm:grid-cols-[1fr_220px]">
          <div className="p-7 sm:p-10">
            <h1 className="text-3xl font-extrabold">{category.name}</h1>
            <p className="mt-3 max-w-xl leading-8 text-blue-100">{category.description}</p>
            <p className="mt-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-sm font-bold">{items.length} منتج</p>
          </div>
          <div className="relative hidden min-h-48 sm:block">
            <ProductImage id={categoryCover(slug)} alt={category.name} priority sizes="220px" />
          </div>
        </div>

        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${c.slug === slug ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-700 hover:text-blue-700"}`}
            >
              {c.short}
            </Link>
          ))}
        </div>

        <div className="py-6">
          <ProductExplorer products={items} fixedCategory={slug} />
        </div>
      </section>
    </>
  );
}
