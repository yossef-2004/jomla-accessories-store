"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { imgSrc } from "@/data/catalog";
import { ChevronIcon, CloseIcon } from "./Icons";

export type LightboxItem = { id: string; alt: string; href?: string; caption?: string };

export function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const item = items[index];
  const n = items.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // في RTL: السهم الأيسر = التالي
      if (e.key === "ArrowLeft") onChange((index + 1) % n);
      if (e.key === "ArrowRight") onChange((index - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [index, n, onChange, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/95"
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm text-slate-300">
          {index + 1} / {n}
        </span>
        <button type="button" onClick={onClose} aria-label="إغلاق" className="rounded-full bg-white/10 p-2.5 text-2xl hover:bg-white/20">
          <CloseIcon />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
        {n > 1 && (
          <button
            type="button"
            aria-label="السابق"
            onClick={() => onChange((index - 1 + n) % n)}
            className="absolute end-2 z-10 rounded-full bg-white/10 p-3 text-2xl text-white hover:bg-white/25 sm:end-4"
          >
            <ChevronIcon />
          </button>
        )}
        <div className="relative h-full w-full">
          <Image src={imgSrc(item.id, "full")} alt={item.alt} fill unoptimized sizes="100vw" className="object-contain" />
        </div>
        {n > 1 && (
          <button
            type="button"
            aria-label="التالي"
            onClick={() => onChange((index + 1) % n)}
            className="absolute start-2 z-10 rounded-full bg-white/10 p-3 text-2xl text-white hover:bg-white/25 sm:start-4"
          >
            <ChevronIcon className="rotate-180" />
          </button>
        )}
      </div>

      <div className="p-4 text-center text-white" onClick={(e) => e.stopPropagation()}>
        <p className="font-bold">{item.alt}</p>
        {item.caption && <p className="mt-0.5 text-sm text-slate-400">{item.caption}</p>}
        {item.href && (
          <Link href={item.href} className="mt-2 inline-block rounded-lg bg-orange-500 px-4 py-1.5 text-sm font-bold hover:bg-orange-600">
            عرض المنتج
          </Link>
        )}
      </div>
    </div>
  );
}
