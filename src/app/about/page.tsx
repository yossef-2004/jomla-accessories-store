import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { PageHero } from "@/components/Section";
import { ProductImage } from "@/components/ProductImage";
import { SITE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "من نحن",
  description: `تعرّف على ${SITE.name}: متجر إكسسوارات الموبايل ومستلزماتها في بغداد، العراق.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="من نحن" subtitle={`${SITE.name} — ${SITE.tagline}.`} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2">
        <div className="space-y-5 leading-9 text-slate-700">
          <h2 className="text-2xl font-extrabold text-slate-900">محل إكسسوارات موبايل في قلب بغداد</h2>
          <p>
            {SITE.name} محل متخصص ببيع إكسسوارات الموبايلات ومستلزماتها في {SITE.address}. نوفر الكيبلات والشواحن
            والسماعات والحوامل والمحولات والساعات الذكية، إضافةً إلى مستلزمات الشبكات والكاميرات، من ماركات معروفة مثل
            Hoco وXO وTP-Link وDahua وغيرها.
          </p>
          <p>
            الصور المعروضة في هذا المتجر هي صور حقيقية لمنتجاتنا داخل المحل. نبيع بالجملة والمفرد، وتستطيع تجهيز طلبك من
            الموقع وإرساله مباشرةً إلى واتساب لنؤكد لك التوفر والسعر وطريقة التسليم.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2 text-center">
            {[
              [PRODUCTS.length, "منتج"],
              [CATEGORIES.length, "قسماً"],
              [56, "صورة حقيقية"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-3xl font-extrabold text-blue-700">{n}</p>
                <p className="text-sm text-slate-500">{l}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/products" className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
              تصفح المنتجات
            </Link>
            <a
              href={whatsappLink("مرحباً، أريد الاستفسار عن منتجاتكم.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-white hover:bg-emerald-600"
            >
              <WhatsAppIcon className="text-xl" /> راسلنا
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {["016", "041", "052", "044"].map((id, i) => (
            <div key={id} className={`relative aspect-[3/4] overflow-hidden rounded-3xl ${i % 2 ? "mt-8" : ""}`}>
              <ProductImage id={id} alt="من داخل محل الجملة اكسورات موبايل" sizes="(max-width:1024px) 50vw, 25vw" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
