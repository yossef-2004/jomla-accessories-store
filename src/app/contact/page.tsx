import type { Metadata } from "next";
import { PageHero } from "@/components/Section";
import { FacebookIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { SITE, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "تواصل معنا",
  description: `تواصل مع ${SITE.name} عبر الهاتف ${SITE.phoneDisplay} أو واتساب أو فيسبوك. الموقع: ${SITE.address}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    {
      icon: <PhoneIcon />,
      title: "اتصال هاتفي",
      value: SITE.phoneDisplay,
      cta: "اتصل الآن",
      href: `tel:${SITE.phoneTel}`,
      color: "bg-blue-700 hover:bg-blue-800",
      tint: "bg-blue-50 text-blue-700",
      external: false,
    },
    {
      icon: <WhatsAppIcon />,
      title: "واتساب",
      value: SITE.whatsappDisplay,
      cta: "ابدأ محادثة",
      href: whatsappLink("مرحباً، أريد الاستفسار عن منتجاتكم."),
      color: "bg-emerald-500 hover:bg-emerald-600",
      tint: "bg-emerald-50 text-emerald-600",
      external: true,
    },
    {
      icon: <FacebookIcon />,
      title: "فيسبوك",
      value: "صفحة المتجر",
      cta: "زيارة الصفحة",
      href: SITE.facebook,
      color: "bg-sky-600 hover:bg-sky-700",
      tint: "bg-sky-50 text-sky-600",
      external: true,
    },
  ];
  return (
    <>
      <PageHero title="تواصل معنا" subtitle="يسعدنا استقبال استفساراتكم وطلباتكم في أي وقت." />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl text-3xl ${c.tint}`}>{c.icon}</span>
              <h2 className="mt-4 text-lg font-extrabold">{c.title}</h2>
              <p dir={c.title === "فيسبوك" ? "rtl" : "ltr"} className="mt-1 text-slate-600">
                {c.value}
              </p>
              <a
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`mt-5 block rounded-xl py-3 font-bold text-white transition ${c.color}`}
              >
                {c.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-orange-50 text-2xl text-orange-600">
            <PinIcon />
          </span>
          <div>
            <h2 className="font-extrabold">موقعنا</h2>
            <p className="mt-1 text-slate-600">{SITE.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("بغداد، العراق")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-bold text-blue-700 hover:underline"
            >
              فتح في الخرائط
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
