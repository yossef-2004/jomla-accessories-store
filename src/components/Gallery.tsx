"use client";

import { useMemo, useState } from "react";
import { ALL_IMAGE_IDS, CATEGORIES, categoryBySlug, imgDims, productForImage } from "@/data/catalog";
import { Lightbox, type LightboxItem } from "./Lightbox";
import { ProductImage } from "./ProductImage";
import { ZoomIcon } from "./Icons";

export function Gallery() {
  const [cat, setCat] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const items: LightboxItem[] = useMemo(
    () =>
      ALL_IMAGE_IDS.flatMap((id) => {
        const p = productForImage(id);
        if (!p) return [];
        if (cat && p.category !== cat) return [];
        return [{ id, alt: p.name, href: `/product/${p.slug}`, caption: categoryBySlug(p.category)?.name }];
      }),
    [cat],
  );

  return (
    <div>
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="تصفية الصور حسب القسم">
        {[{ slug: "", short: "الكل" }, ...CATEGORIES].map((c) => (
          <button
            key={c.slug || "all"}
            type="button"
            role="tab"
            aria-selected={cat === c.slug}
            onClick={() => setCat(c.slug)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition ${cat === c.slug ? "border-blue-700 bg-blue-700 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-blue-700"}`}
          >
            {c.short}
          </button>
        ))}
      </div>
      <p className="mb-4 text-sm text-slate-500">{items.length} صورة</p>

      <div className="columns-2 gap-3 sm:columns-3 lg:columns-4">
        {items.map((it, i) => {
          const [w, h] = imgDims(it.id);
          return (
            <button
              key={it.id}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`تكبير صورة ${it.alt}`}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-slate-200"
              style={{ aspectRatio: `${w} / ${h}` }}
            >
              <ProductImage id={it.id} alt={it.alt} className="transition duration-500 group-hover:scale-105" sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-slate-900/80 to-transparent p-3 text-start text-xs font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="line-clamp-2">{it.alt}</span>
                <ZoomIcon className="shrink-0 text-lg" />
              </span>
            </button>
          );
        })}
      </div>

      {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </div>
  );
}
