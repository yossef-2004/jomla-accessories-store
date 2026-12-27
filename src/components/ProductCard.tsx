import Link from "next/link";
import { categoryBySlug, formatIQD, isInStock, type Product } from "@/data/catalog";
import { ProductImage } from "./ProductImage";
import { AddToCartButton } from "./AddToCartButton";

export function PriceTag({ product, large = false }: { product: Product; large?: boolean }) {
  if (product.price == null) {
    return <span className={`font-bold text-slate-600 ${large ? "text-lg" : "text-sm"}`}>السعر عند الطلب</span>;
  }
  return (
    <span className="flex items-baseline gap-2">
      <span className={`font-extrabold text-blue-800 ${large ? "text-2xl" : "text-base"}`}>
        {formatIQD(product.price)}
      </span>
      {product.oldPrice ? (
        <span className="text-xs text-slate-400 line-through">{formatIQD(product.oldPrice)}</span>
      ) : null}
    </span>
  );
}

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const cat = categoryBySlug(product.category);
  const inStock = isInStock(product);
  const href = `/product/${product.slug}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-slate-100" aria-label={product.name}>
        <ProductImage
          id={product.images[0]}
          alt={product.name}
          priority={priority}
          className="transition duration-500 group-hover:scale-105"
        />
        <span className="absolute start-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-700 shadow-sm backdrop-blur">
          {product.type}
        </span>
        {product.images.length > 1 && (
          <span className="absolute end-2 bottom-2 rounded-full bg-slate-900/70 px-2 py-0.5 text-[11px] font-semibold text-white">
            {product.images.length} صور
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3.5">
        {cat && <span className="text-xs font-semibold text-orange-600">{cat.name}</span>}
        <h3 className="line-clamp-2 min-h-[2.8rem] text-[15px] font-bold leading-snug text-slate-900">
          <Link href={href} className="hover:text-blue-700">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center justify-between gap-2">
          <PriceTag product={product} />
          <span className={`text-xs font-semibold ${inStock ? "text-emerald-600" : "text-red-600"}`}>
            {inStock ? "متوفر للطلب" : "غير متوفر"}
          </span>
        </div>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
          <Link
            href={href}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-700 hover:text-blue-700"
          >
            التفاصيل
          </Link>
          {product.options ? (
            <Link
              href={href}
              className="inline-flex items-center justify-center rounded-xl bg-blue-700 px-3 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              اختر {product.options.title}
            </Link>
          ) : (
            <AddToCartButton slug={product.slug} disabled={!inStock} compact className="!px-2" />
          )}
        </div>
      </div>
    </article>
  );
}
