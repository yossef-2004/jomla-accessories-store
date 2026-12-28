"use client";

import Link from "next/link";
import { useState } from "react";
import { categoryBySlug, isInStock, maxQty, type Product } from "@/data/catalog";
import { SITE, whatsappLink } from "@/lib/site";
import { AddToCartButton } from "./AddToCartButton";
import { BackButton } from "./BackButton";
import { MinusIcon, PlusIcon, WhatsAppIcon, ZoomIcon, CheckIcon } from "./Icons";
import { Lightbox } from "./Lightbox";
import { PriceTag } from "./ProductCard";
import { ProductImage } from "./ProductImage";

export function ProductDetail({ product }: { product: Product }) {
  const allImages = Array.from(new Set([...product.images, ...(product.options?.values.map((v) => v.image).filter(Boolean) as string[] ?? [])]));
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [option, setOption] = useState<string | undefined>(product.options?.values[0]?.label);
  const [qty, setQty] = useState(1);

  const cat = categoryBySlug(product.category);
  const inStock = isInStock(product);
  const limit = maxQty(product);

  function pickOption(label: string, image?: string) {
    setOption(label);
    if (image) setActive(Math.max(0, allImages.indexOf(image)));
  }

  const inquiry = `مرحباً، أريد الاستفسار عن المنتج: ${product.name}${option ? ` (${product.options?.title}: ${option})` : ""}\n${SITE.url}/product/${product.slug}`;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      {/* الصور */}
      <div>
        <button
          type="button"
          onClick={() => setZoom(active)}
          className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100"
          aria-label="تكبير الصورة"
        >
          <ProductImage id={allImages[active]} alt={product.name} size="full" priority fit="contain" sizes="(max-width:1024px) 100vw, 50vw" />
          <span className="absolute end-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-xl text-slate-700 shadow transition group-hover:bg-white">
            <ZoomIcon />
          </span>
        </button>
        {allImages.length > 1 && (
          <div className="mt-3 grid grid-cols-5 gap-2.5">
            {allImages.map((id, i) => (
              <button
                key={id}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`صورة ${i + 1}`}
                aria-current={i === active}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-slate-100 ${i === active ? "border-blue-700" : "border-transparent hover:border-slate-300"}`}
              >
                <ProductImage id={id} alt={`${product.name} - صورة ${i + 1}`} sizes="120px" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* المعلومات */}
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          {cat && (
            <Link href={`/category/${cat.slug}`} className="rounded-full bg-orange-100 px-3 py-1 text-orange-700 hover:bg-orange-200">
              {cat.name}
            </Link>
          )}
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{product.type}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold leading-snug text-slate-900">{product.name}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-4">
          <PriceTag product={product} large />
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${inStock ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            <CheckIcon /> {inStock ? "متوفر للطلب" : "غير متوفر حالياً"}
          </span>
        </div>
        {product.price == null && (
          <p className="mt-2 text-sm text-slate-500">السعر غير معروض حالياً؛ نؤكده لك عبر واتساب عند إرسال الطلب.</p>
        )}

        <p className="mt-5 leading-8 text-slate-700">{product.description}</p>

        {product.features && (
          <ul className="mt-4 grid gap-2 text-sm text-slate-700">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckIcon className="shrink-0 text-lg text-emerald-600" /> {f}
              </li>
            ))}
          </ul>
        )}

        {product.options && (
          <fieldset className="mt-6">
            <legend className="mb-2 text-sm font-bold text-slate-700">{product.options.title}</legend>
            <div className="flex flex-wrap gap-2">
              {product.options.values.map((v) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => pickOption(v.label, v.image)}
                  aria-pressed={option === v.label}
                  className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${option === v.label ? "border-blue-700 bg-blue-50 text-blue-700" : "border-slate-300 text-slate-700 hover:border-blue-400"}`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {product.compat && (
          <div className="mt-6">
            <h2 className="mb-2 text-sm font-bold text-slate-700">التوافق</h2>
            <div className="flex flex-wrap gap-2 text-sm">
              {product.compat.includes("iphone") && <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-semibold">آيفون (Lightning)</span>}
              {product.compat.includes("android") && <span className="rounded-lg bg-slate-100 px-3 py-1.5 font-semibold">أندرويد (Type-C / Micro)</span>}
            </div>
          </div>
        )}

        {product.specs && (
          <div className="mt-6">
            <h2 className="mb-2 text-sm font-bold text-slate-700">المواصفات</h2>
            <dl className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white text-sm">
              {product.specs.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-3 px-4 py-2.5">
                  <dt className="font-semibold text-slate-500">{k}</dt>
                  <dd className="font-bold text-slate-800">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* الشراء */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-xl border border-slate-300">
              <button
                type="button"
                aria-label="تقليل الكمية"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 text-lg text-slate-700 hover:text-blue-700"
              >
                <MinusIcon />
              </button>
              <span className="w-10 text-center font-extrabold" aria-live="polite">
                {qty}
              </span>
              <button
                type="button"
                aria-label="زيادة الكمية"
                onClick={() => setQty((q) => Math.min(limit, q + 1))}
                className="p-3 text-lg text-slate-700 hover:text-blue-700"
              >
                <PlusIcon />
              </button>
            </div>
            <AddToCartButton slug={product.slug} option={option} qty={qty} disabled={!inStock} className="flex-1 !py-3.5 text-base" />
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Link
              href="/cart"
              className="rounded-xl border border-slate-300 py-3 text-center text-sm font-bold text-slate-700 hover:border-blue-700 hover:text-blue-700"
            >
              عرض السلة
            </Link>
            <a
              href={whatsappLink(inquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-white hover:bg-emerald-600"
            >
              <WhatsAppIcon className="text-lg" /> استفسر عبر واتساب
            </a>
          </div>
        </div>
      </div>

      {zoom !== null && (
        <Lightbox
          items={allImages.map((id, i) => ({ id, alt: `${product.name} - صورة ${i + 1}` }))}
          index={zoom}
          onChange={(i) => {
            setZoom(i);
            setActive(i);
          }}
          onClose={() => setZoom(null)}
        />
      )}
    </div>
  );
}
