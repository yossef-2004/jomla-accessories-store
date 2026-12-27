"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { CartIcon, CheckIcon } from "./Icons";

export function AddToCartButton({
  slug,
  option,
  qty = 1,
  disabled = false,
  className = "",
  compact = false,
}: {
  slug: string;
  option?: string;
  qty?: number;
  disabled?: boolean;
  className?: string;
  compact?: boolean;
}) {
  const { add } = useCart();
  const [state, setState] = useState<"idle" | "added" | "limit">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function onClick() {
    const ok = add(slug, option, qty);
    setState(ok ? "added" : "limit");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 ${className}`}
    >
      {state === "added" ? <CheckIcon className="text-lg" /> : <CartIcon className="text-lg" />}
      <span aria-live="polite">
        {disabled
          ? "غير متوفر"
          : state === "added"
            ? "أُضيف للسلة"
            : state === "limit"
              ? "بلغت أقصى كمية متاحة"
              : compact
                ? "أضف للسلة"
                : "إضافة إلى السلة"}
      </span>
    </button>
  );
}
