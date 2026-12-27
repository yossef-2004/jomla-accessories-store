import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./Icons";

export function SectionHeading({
  title,
  subtitle,
  href,
  hrefLabel = "عرض الكل",
}: {
  title: string;
  subtitle?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-900">
          {hrefLabel}
          <ArrowIcon className="rotate-0" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="border-b border-slate-200 bg-gradient-to-l from-blue-50 via-white to-orange-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl leading-8 text-slate-600">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="مسار التنقل" className="mx-auto max-w-7xl px-4 pt-6 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.href ? (
              <Link href={it.href} className="hover:text-blue-700">
                {it.label}
              </Link>
            ) : (
              <span className="font-semibold text-slate-800">{it.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden>›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
