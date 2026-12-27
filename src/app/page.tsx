import Link from "next/link";
import {
  CATEGORIES,
  PRODUCTS,
  categoryCover,
  latestProducts,
  offerProducts,
  productBySlug,
  productsInCategory,
  type Product,
} from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { SectionHeading } from "@/components/Section";
import { BoxIcon, FacebookIcon, PhoneIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE, whatsappLink } from "@/lib/site";

const FEATURED_ORDER = [
  "xo-m50-pro-smart-watch",
  "hoco-c105a-charger-set",
  "pink-cat-ear-wireless-headphones",
  "kotion-each-g9000-headset",
  "hoco-car-phone-holder",
  "zqs1202-wireless-speaker",
  "hoco-hb26-4in1-hub",
  "tp-link-archer-c50-router",
];

export default function HomePage() {
  const featured = FEATURED_ORDER.map(productBySlug).filter((p): p is Product => Boolean(p));
  const latest = latestProducts(8);
  const offers = offerProducts();

  return (
    <>
      {/* الواجهة الرئيسية */}
      <section className="relative overflow-hidden bg-gradient-to-bl from-blue-50 via-white to-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-20">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-bold text-orange-700">
              <BoxIcon /> بغداد · بيع بالجملة والمفرد
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              كل ما يحتاجه موبايلك
              <br />
              <span className="text-blue-700">في مكان واحد</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              كيبلات، شواحن، سماعات، حوامل، ساعات ذكية وأكثر من {PRODUCTS.length} منتجاً حقيقياً من محلنا.
              اختر منتجاتك، أضفها للسلة، وأرسل طلبك عبر واتساب خلال دقائق.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-xl bg-blue-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
              >
                تصفح المنتجات
              </Link>
              <Link
                href="/categories"
                className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-bold text-slate-800 transition hover:border-blue-700 hover:text-blue-700"
              >
                الأقسام
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="text-xl text-emerald-500" /> طلب عبر واتساب
              </span>
              <span className="flex items-center gap-2">
                <ShieldIcon className="text-xl text-blue-600" /> ماركات معروفة
              </span>
              <span className="flex items-center gap-2">
                <BoxIcon className="text-xl text-orange-500" /> {CATEGORIES.length} قسماً
              </span>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-3 sm:gap-4" aria-label="صور من منتجات المحل">
            <div className="relative col-span-3 row-span-2 aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
              <ProductImage id="035" alt="شاحن Hoco C105A من محلنا" size="full" priority sizes="(max-width:1024px) 60vw, 30vw" />
            </div>
            <div className="relative col-span-2 aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <ProductImage id="037" alt="محول Hoco LS37 USB-C إلى 3.5mm" priority sizes="(max-width:1024px) 40vw, 20vw" />
            </div>
            <div className="relative col-span-2 aspect-[3/4] overflow-hidden rounded-3xl shadow-lg">
              <ProductImage id="004" alt="ساعة ذكية XO M50 Pro" priority sizes="(max-width:1024px) 40vw, 20vw" />
            </div>
          </div>
        </div>
      </section>

      {/* التصنيفات المصورة */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <SectionHeading title="تسوّق حسب القسم" subtitle="كل قسم يحتوي منتجات حقيقية بصورها" href="/categories" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200"
            >
              <ProductImage id={categoryCover(c.slug)} alt={c.name} className="transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <h3 className="text-[15px] font-extrabold leading-snug">{c.name}</h3>
                <p className="mt-0.5 text-xs text-slate-200">{productsInCategory(c.slug).length} منتج</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* الأكثر تميزاً */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <SectionHeading title="المنتجات الأكثر تميزاً" subtitle="اختيارات من مختلف الأقسام" href="/products" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* العروض */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        {offers.length > 0 ? (
          <>
            <SectionHeading title="العروض" subtitle="خصومات على منتجات مختارة" />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {offers.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </>
        ) : (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-blue-800 to-blue-700 p-8 text-white sm:p-12">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-extrabold sm:text-3xl">تريد أسعار الجملة أو عرض سعر لكمية؟</h2>
              <p className="mt-3 leading-8 text-blue-100">
                أضف المنتجات للسلة وأرسل الطلب، أو راسلنا مباشرة وسنزودك بالأسعار والعروض الحالية على الفور.
              </p>
              <a
                href={whatsappLink("مرحباً، أريد أسعار الجملة والعروض الحالية.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-white transition hover:bg-emerald-600"
              >
                <WhatsAppIcon className="text-xl" /> اطلب عرض سعر عبر واتساب
              </a>
            </div>
          </div>
        )}
      </section>

      {/* أحدث المنتجات */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <SectionHeading title="أحدث المنتجات" subtitle="آخر ما أضفناه إلى المتجر" href="/products" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {latest.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* مميزات التسوق */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <SectionHeading title="لماذا تتسوق معنا؟" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <WhatsAppIcon />, title: "طلب سهل عبر واتساب", text: "تُجهَّز رسالة الطلب بالكامل تلقائياً، وما عليك إلا الإرسال.", color: "text-emerald-600 bg-emerald-50" },
            { icon: <BoxIcon />, title: "تشكيلة متنوعة", text: `${CATEGORIES.length} قسماً من الكيبلات والشواحن إلى الشبكات والكاميرات.`, color: "text-blue-700 bg-blue-50" },
            { icon: <ShieldIcon />, title: "ماركات معروفة", text: "Hoco وXO وTP-Link وDahua وToshiba وغيرها من الماركات.", color: "text-orange-600 bg-orange-50" },
            { icon: <TruckIcon />, title: "نرتب التسليم معك", text: "نتفق على طريقة التسليم والدفع عبر واتساب حسب محافظتك.", color: "text-violet-600 bg-violet-50" },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${f.color}`}>{f.icon}</span>
              <h3 className="mt-4 font-extrabold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* التواصل */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">تواصل معنا</h2>
            <p className="mt-3 leading-8 text-slate-600">
              للاستفسار عن منتج أو سعر أو كمية، نحن بانتظارك في {SITE.address}. اتصل أو راسلنا في أي وقت.
            </p>
            <p dir="ltr" className="mt-4 text-start text-2xl font-extrabold text-blue-800">
              {SITE.phoneDisplay}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            <a
              href={`tel:${SITE.phoneTel}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 font-bold text-white hover:bg-blue-800"
            >
              <PhoneIcon className="text-xl" /> اتصل بنا
            </a>
            <a
              href={whatsappLink("مرحباً، أريد الاستفسار عن منتجاتكم.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 font-bold text-white hover:bg-emerald-600"
            >
              <WhatsAppIcon className="text-xl" /> واتساب
            </a>
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3.5 font-bold text-white hover:bg-sky-700"
            >
              <FacebookIcon className="text-xl" /> فيسبوك
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
