"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, hasPrices, isInStock, productTypes, type Compat, type Product } from "@/data/catalog";
import { ProductCard } from "./ProductCard";

export type ExplorerInitial = {
  q?: string;
  category?: string;
  type?: string;
  compat?: string;
  available?: boolean;
  min?: string;
  max?: string;
  sort?: string;
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();

const selectCls =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

export function ProductExplorer({
  products,
  initial = {},
  fixedCategory,
}: {
  products: Product[];
  initial?: ExplorerInitial;
  fixedCategory?: string;
}) {
  const [q, setQ] = useState(initial.q ?? "");
  const [category, setCategory] = useState(initial.category ?? "");
  const [type, setType] = useState(initial.type ?? "");
  const [compat, setCompat] = useState(initial.compat ?? "");
  const [available, setAvailable] = useState(Boolean(initial.available));
  const [min, setMin] = useState(initial.min ?? "");
  const [max, setMax] = useState(initial.max ?? "");
  const [sort, setSort] = useState(initial.sort ?? "default");
  const [showFilters, setShowFilters] = useState(false);

  const types = useMemo(
    () =>
      fixedCategory
        ? Array.from(new Set(products.map((p) => p.type))).sort((a, b) => a.localeCompare(b, "ar"))
        : productTypes,
    [products, fixedCategory],
  );

  const results = useMemo(() => {
    const nq = normalize(q);
    const words = nq.split(/\s+/).filter(Boolean);
    const lo = min ? Number(min) : null;
    const hi = max ? Number(max) : null;
    const list = products.filter((p) => {
      if (words.length) {
        const hay = normalize(`${p.name} ${p.type} ${p.description} ${p.specs?.map((s) => s[1]).join(" ") ?? ""}`);
        if (!words.every((w) => hay.includes(w))) return false;
      }
      if (category && p.category !== category) return false;
      if (type && p.type !== type) return false;
      if (compat && !p.compat?.includes(compat as Compat)) return false;
      if (available && !isInStock(p)) return false;
      if (lo != null && (p.price == null || p.price < lo)) return false;
      if (hi != null && (p.price == null || p.price > hi)) return false;
      return true;
    });
    if (sort === "price-asc") list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    if (sort === "price-desc") list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    return list;
  }, [products, q, category, type, compat, available, min, max, sort]);

  const activeCount = [category, type, compat, available, min, max].filter(Boolean).length;

  function reset() {
    setQ("");
    setCategory("");
    setType("");
    setCompat("");
    setAvailable(false);
    setMin("");
    setMax("");
    setSort("default");
  }

  return (
    <div>
      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="ex-q" className="sr-only">
              بحث بالاسم
            </label>
            <input
              id="ex-q"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث بالاسم: مثال «شاحن» أو «Hoco»…"
              className={selectCls}
            />
          </div>
          <div className="flex gap-3">
            <label htmlFor="ex-sort" className="sr-only">
              الترتيب
            </label>
            <select id="ex-sort" value={sort} onChange={(e) => setSort(e.target.value)} className={`${selectCls} sm:w-44`}>
              <option value="default">الترتيب الافتراضي</option>
              <option value="name">الاسم (أ - ي)</option>
              {hasPrices && <option value="price-asc">السعر: الأقل أولاً</option>}
              {hasPrices && <option value="price-desc">السعر: الأعلى أولاً</option>}
            </select>
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700 hover:border-blue-700 hover:text-blue-700 lg:hidden"
              aria-expanded={showFilters}
            >
              تصفية{activeCount ? ` (${activeCount})` : ""}
            </button>
          </div>
        </div>

        <div className={`${showFilters ? "grid" : "hidden"} mt-4 gap-3 sm:grid-cols-2 lg:grid lg:grid-cols-4`}>
          {!fixedCategory && (
            <div>
              <label htmlFor="ex-cat" className="mb-1 block text-xs font-bold text-slate-500">
                التصنيف
              </label>
              <select id="ex-cat" value={category} onChange={(e) => setCategory(e.target.value)} className={selectCls}>
                <option value="">كل التصنيفات</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="ex-type" className="mb-1 block text-xs font-bold text-slate-500">
              نوع المنتج
            </label>
            <select id="ex-type" value={type} onChange={(e) => setType(e.target.value)} className={selectCls}>
              <option value="">كل الأنواع</option>
              {types.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="ex-compat" className="mb-1 block text-xs font-bold text-slate-500">
              التوافق
            </label>
            <select id="ex-compat" value={compat} onChange={(e) => setCompat(e.target.value)} className={selectCls}>
              <option value="">الكل</option>
              <option value="iphone">آيفون (Lightning)</option>
              <option value="android">أندرويد (Type-C / Micro)</option>
            </select>
          </div>
          {hasPrices && (
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label htmlFor="ex-min" className="mb-1 block text-xs font-bold text-slate-500">
                  السعر من (د.ع)
                </label>
                <input id="ex-min" inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} className={selectCls} />
              </div>
              <div>
                <label htmlFor="ex-max" className="mb-1 block text-xs font-bold text-slate-500">
                  إلى
                </label>
                <input id="ex-max" inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} className={selectCls} />
              </div>
            </div>
          )}
          <label className="flex cursor-pointer items-center gap-2 self-end rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700">
            <input type="checkbox" checked={available} onChange={(e) => setAvailable(e.target.checked)} className="h-4 w-4 accent-blue-700" />
            المنتجات المتوفرة فقط
          </label>
        </div>
      </div>

      <div className="mb-4 mt-5 flex items-center justify-between text-sm text-slate-500">
        <p aria-live="polite">
          <strong className="text-slate-900">{results.length}</strong> منتج
          {q.trim() ? ` لنتائج «${q.trim()}»` : ""}
        </p>
        {(activeCount > 0 || q || sort !== "default") && (
          <button type="button" onClick={reset} className="font-bold text-blue-700 hover:underline">
            مسح التصفية
          </button>
        )}
      </div>

      {results.length ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <p className="text-lg font-bold text-slate-800">لا توجد منتجات مطابقة</p>
          <p className="mt-2 text-sm text-slate-500">جرّب كلمات أخرى أو امسح التصفية.</p>
          <button type="button" onClick={reset} className="mt-5 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white">
            مسح التصفية
          </button>
        </div>
      )}
    </div>
  );
}
