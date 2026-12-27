"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { useCart } from "@/lib/cart";
import { Logo } from "./Logo";
import { CartIcon, CloseIcon, FacebookIcon, MenuIcon, PhoneIcon, PinIcon, SearchIcon, WhatsAppIcon } from "./Icons";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const term = q.trim();
    setOpen(false);
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
  }

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      {/* شريط معلومات الاتصال */}
      <div className="bg-slate-900 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={`tel:${SITE.phoneTel}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <PhoneIcon className="text-sm text-orange-400" />
              <span dir="ltr">{SITE.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <PinIcon className="text-sm text-orange-400" />
              {SITE.address}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <WhatsAppIcon className="text-sm text-emerald-400" /> واتساب
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <FacebookIcon className="text-sm text-sky-400" /> فيسبوك
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <button
          type="button"
          className="rounded-lg p-2 text-2xl text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
        <Logo />

        <form onSubmit={onSearch} role="search" className="mx-4 hidden flex-1 lg:flex">
          <label htmlFor="site-search" className="sr-only">
            ابحث عن منتج
          </label>
          <div className="relative w-full max-w-xl">
            <input
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج: كيبل، شاحن، سماعة…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pe-4 ps-11 text-sm outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute start-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-blue-700 p-2 text-white hover:bg-blue-800"
            >
              <SearchIcon />
            </button>
          </div>
        </form>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <Link
            href="/cart"
            className="relative inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2.5 text-sm font-bold text-slate-800 transition hover:bg-slate-200"
            aria-label={`سلة المشتريات، ${count} منتج`}
          >
            <CartIcon className="text-xl" />
            <span className="hidden sm:inline">السلة</span>
            <span
              className={`absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-orange-500 px-1 text-[11px] font-extrabold text-white ${count ? "" : "hidden"}`}
            >
              {count}
            </span>
          </Link>
        </div>
      </div>

      {/* قائمة التنقل */}
      <nav className="hidden border-t border-slate-100 lg:block" aria-label="التنقل الرئيسي">
        <ul className="mx-auto flex max-w-7xl items-center gap-1 px-4">
          {NAV.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                className={`block border-b-2 px-4 py-3 text-sm font-bold transition ${isActive(n.href) ? "border-blue-700 text-blue-700" : "border-transparent text-slate-600 hover:text-blue-700"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* قائمة الموبايل */}
      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 lg:hidden">
          <form onSubmit={onSearch} role="search" className="relative mt-3">
            <label htmlFor="m-search" className="sr-only">
              ابحث عن منتج
            </label>
            <input
              id="m-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج…"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pe-4 ps-11 text-sm outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute start-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-blue-700 p-2 text-white"
            >
              <SearchIcon />
            </button>
          </form>
          <ul className="mt-3 grid gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-bold ${isActive(n.href) ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
