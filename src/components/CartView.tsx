"use client";

import Link from "next/link";
import { formatIQD, maxQty } from "@/data/catalog";
import { useCart } from "@/lib/cart";
import { CartIcon, MinusIcon, PlusIcon, TrashIcon } from "./Icons";
import { ProductImage } from "./ProductImage";

export function CartSummary({ compact = false }: { compact?: boolean }) {
  const { lines, count, total, unpriced } = useCart();
  return (
    <div className="space-y-3 text-sm">
      <div className="flex justify-between text-slate-600">
        <span>عدد القطع</span>
        <strong className="text-slate-900">{count}</strong>
      </div>
      {!compact && (
        <div className="flex justify-between text-slate-600">
          <span>عدد المنتجات</span>
          <strong className="text-slate-900">{lines.length}</strong>
        </div>
      )}
      <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base">
        <span className="font-bold">المجموع</span>
        <strong className="text-xl text-blue-800">
          {unpriced === lines.length ? "يُحدد عند التأكيد" : formatIQD(total)}
        </strong>
      </div>
      {unpriced > 0 && unpriced < lines.length && (
        <p className="text-xs leading-6 text-orange-700">
          المجموع أعلاه يشمل المنتجات المسعّرة فقط؛ أسعار {unpriced} منتج/منتجات أخرى تُؤكَّد عبر واتساب.
        </p>
      )}
      {unpriced === lines.length && lines.length > 0 && (
        <p className="text-xs leading-6 text-slate-500">
          الأسعار غير معروضة حالياً؛ سنؤكد لك سعر كل منتج والمجموع النهائي عبر واتساب قبل التنفيذ.
        </p>
      )}
    </div>
  );
}

export function CartView() {
  const { lines, setQty, remove, clear } = useCart();

  if (!lines.length) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-blue-50 text-4xl text-blue-700">
          <CartIcon />
        </span>
        <h2 className="mt-5 text-xl font-extrabold">سلتك فارغة</h2>
        <p className="mt-2 text-slate-500">ابدأ بإضافة المنتجات التي تعجبك.</p>
        <Link href="/products" className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="space-y-4">
        {lines.map((l) => (
          <li key={`${l.slug}|${l.option ?? ""}`} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
            <Link href={`/product/${l.slug}`} className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-32 sm:w-28">
              <ProductImage
                id={l.option ? (l.product.options?.values.find((v) => v.label === l.option)?.image ?? l.product.images[0]) : l.product.images[0]}
                alt={l.product.name}
                sizes="112px"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Link href={`/product/${l.slug}`} className="font-extrabold leading-snug text-slate-900 hover:text-blue-700">
                    {l.product.name}
                  </Link>
                  {l.option && (
                    <p className="mt-1 text-xs text-slate-500">
                      {l.product.options?.title}: <strong>{l.option}</strong>
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => remove(l.slug, l.option)}
                  aria-label={`حذف ${l.product.name}`}
                  className="rounded-lg p-2 text-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <TrashIcon />
                </button>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {l.unit == null ? "السعر عند الطلب" : `${formatIQD(l.unit)} للقطعة`}
              </p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                <div className="flex items-center rounded-xl border border-slate-300">
                  <button
                    type="button"
                    aria-label="تقليل الكمية"
                    onClick={() => setQty(l.slug, l.option, l.qty - 1)}
                    disabled={l.qty <= 1}
                    className="p-2.5 text-slate-700 hover:text-blue-700 disabled:opacity-30"
                  >
                    <MinusIcon />
                  </button>
                  <input
                    aria-label="الكمية"
                    inputMode="numeric"
                    value={l.qty}
                    onChange={(e) => setQty(l.slug, l.option, Number(e.target.value.replace(/\D/g, "")) || 1)}
                    className="w-12 bg-transparent text-center font-extrabold outline-none"
                  />
                  <button
                    type="button"
                    aria-label="زيادة الكمية"
                    onClick={() => setQty(l.slug, l.option, l.qty + 1)}
                    disabled={l.qty >= maxQty(l.product)}
                    className="p-2.5 text-slate-700 hover:text-blue-700 disabled:opacity-30"
                  >
                    <PlusIcon />
                  </button>
                </div>
                <strong className="text-blue-800">{l.lineTotal == null ? "—" : formatIQD(l.lineTotal)}</strong>
              </div>
            </div>
          </li>
        ))}
        <li>
          <button type="button" onClick={clear} className="text-sm font-bold text-red-600 hover:underline">
            إفراغ السلة
          </button>
        </li>
      </ul>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-40">
        <h2 className="mb-4 text-lg font-extrabold">ملخص الطلب</h2>
        <CartSummary />
        <Link href="/checkout" className="mt-5 block rounded-xl bg-blue-700 py-3.5 text-center font-bold text-white hover:bg-blue-800">
          إتمام الطلب
        </Link>
        <Link href="/products" className="mt-3 block text-center text-sm font-bold text-slate-600 hover:text-blue-700">
          متابعة التسوق
        </Link>
      </aside>
    </div>
  );
}
