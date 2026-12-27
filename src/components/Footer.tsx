import Link from "next/link";
import { CATEGORIES } from "@/data/catalog";
import { NAV, SITE, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";
import { FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-7 text-slate-400">{SITE.tagline}. نوفر لك منتجات متنوعة بطلب سهل وسريع عبر واتساب.</p>
          <div className="flex gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساب"
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-800 text-xl text-emerald-400 transition hover:bg-emerald-500 hover:text-white"
            >
              <WhatsAppIcon />
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك"
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-800 text-xl text-sky-400 transition hover:bg-sky-500 hover:text-white"
            >
              <FacebookIcon />
            </a>
            <a
              href={`tel:${SITE.phoneTel}`}
              aria-label="اتصال"
              className="grid h-10 w-10 place-items-center rounded-full bg-slate-800 text-xl text-orange-400 transition hover:bg-orange-500 hover:text-white"
            >
              <PhoneIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">روابط سريعة</h3>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="hover:text-white">
                سلة المشتريات
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-white">
                إتمام الطلب
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">الأقسام</h3>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-bold text-white">تواصل معنا</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <PhoneIcon className="text-lg text-orange-400" />
              <a href={`tel:${SITE.phoneTel}`} dir="ltr" className="hover:text-white">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="text-lg text-emerald-400" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" dir="ltr" className="hover:text-white">
                {SITE.whatsappDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <PinIcon className="text-lg text-orange-400" />
              {SITE.address}
            </li>
            <li className="flex items-center gap-2">
              <FacebookIcon className="text-lg text-sky-400" />
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                صفحتنا على فيسبوك
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {SITE.name}. جميع الحقوق محفوظة. لا نحتفظ ببيانات العملاء؛ تُرسل بيانات الطلب مباشرةً عبر واتساب.
      </div>
    </footer>
  );
}
