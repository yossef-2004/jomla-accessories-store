import Link from "next/link";
import { SITE } from "@/lib/site";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#1d4ed8" />
      <rect x="15" y="9" width="18" height="30" rx="4" fill="none" stroke="#fff" strokeWidth="2.6" />
      <path d="M22 13h4" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M25.5 18 20.5 26h4l-1.2 6 5.2-8.2h-4l1-5.8Z" fill="#fb923c" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={SITE.name}>
      <LogoMark />
      <span className="flex flex-col leading-tight">
        <span className={`text-lg font-extrabold ${light ? "text-white" : "text-slate-900"}`}>{SITE.name}</span>
        <span className={`text-[11px] ${light ? "text-slate-300" : "text-slate-500"}`}>بغداد · العراق</span>
      </span>
    </Link>
  );
}
