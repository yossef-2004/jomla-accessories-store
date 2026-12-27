"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { maxQty, productBySlug, type Product } from "@/data/catalog";

export type CartLine = { slug: string; option?: string; qty: number };
export type DetailedLine = CartLine & { product: Product; unit: number | null; lineTotal: number | null };

const KEY = "aljumla-cart-v1";
const listeners = new Set<() => void>();

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function parse(raw: string): CartLine[] {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data
      .filter((l) => l && typeof l.slug === "string" && Number.isFinite(l.qty) && productBySlug(l.slug))
      .map((l) => ({ slug: l.slug, option: typeof l.option === "string" ? l.option : undefined, qty: Math.floor(l.qty) }));
  } catch {
    return [];
  }
}

function write(lines: CartLine[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* التخزين غير متاح */
  }
  listeners.forEach((l) => l());
}

const same = (a: CartLine, slug: string, option?: string) => a.slug === slug && (a.option ?? "") === (option ?? "");

export function useCart() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const lines = useMemo(() => parse(raw), [raw]);

  const detailed: DetailedLine[] = useMemo(
    () =>
      lines.map((l) => {
        const product = productBySlug(l.slug)!;
        const unit = product.price;
        return { ...l, product, unit, lineTotal: unit == null ? null : unit * l.qty };
      }),
    [lines],
  );

  const count = detailed.reduce((s, l) => s + l.qty, 0);
  const total = detailed.reduce((s, l) => s + (l.lineTotal ?? 0), 0);
  const unpriced = detailed.filter((l) => l.unit == null).length;

  /** يرجع false إذا تم الوصول لحد المخزون */
  const add = useCallback((slug: string, option?: string, qty = 1) => {
    const product = productBySlug(slug);
    if (!product) return false;
    const current = parse(readRaw());
    const idx = current.findIndex((l) => same(l, slug, option));
    const limit = maxQty(product);
    const nextQty = Math.min(limit, (idx >= 0 ? current[idx].qty : 0) + qty);
    const reached = (idx >= 0 ? current[idx].qty : 0) + qty > limit;
    if (idx >= 0) current[idx] = { ...current[idx], qty: nextQty };
    else current.push({ slug, option, qty: nextQty });
    write(current);
    return !reached;
  }, []);

  const setQty = useCallback((slug: string, option: string | undefined, qty: number) => {
    const product = productBySlug(slug);
    if (!product) return;
    const q = Math.max(1, Math.min(maxQty(product), Math.floor(qty) || 1));
    write(parse(readRaw()).map((l) => (same(l, slug, option) ? { ...l, qty: q } : l)));
  }, []);

  const remove = useCallback((slug: string, option?: string) => {
    write(parse(readRaw()).filter((l) => !same(l, slug, option)));
  }, []);

  const clear = useCallback(() => write([]), []);

  return { lines: detailed, count, total, unpriced, add, setQty, remove, clear };
}
