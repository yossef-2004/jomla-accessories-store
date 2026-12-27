import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, categoryBySlug, productBySlug } from "@/data/catalog";
import { ProductDetail } from "@/components/ProductDetail";
import { ProductCard } from "@/components/ProductCard";
import { Breadcrumbs, SectionHeading } from "@/components/Section";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.name, description: p.description, images: [`/products/${p.images[0]}.webp`] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();
  const cat = categoryBySlug(product.category);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => `${SITE.url}/products/${i}.webp`),
    category: cat?.name,
    ...(product.price != null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "IQD",
            price: product.price,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { href: "/", label: "الرئيسية" },
          ...(cat ? [{ href: `/category/${cat.slug}`, label: cat.name }] : []),
          { label: product.name },
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <ProductDetail product={product} />
        {related.length > 0 && (
          <section className="mt-16">
            <SectionHeading title="منتجات مشابهة من نفس القسم" href={cat ? `/category/${cat.slug}` : undefined} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
