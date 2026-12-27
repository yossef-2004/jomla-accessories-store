export const SITE = {
  name: "الجملة اكسورات موبايل",
  tagline: "إكسسوارات الموبايل ومستلزماتها بالجملة والمفرد",
  description:
    "متجر الجملة اكسورات موبايل في بغداد، العراق: كيبلات وشواحن وسماعات وحوامل وإكسسوارات موبايل متنوعة. اطلب بسهولة عبر واتساب.",
  phoneDisplay: "0786 338 8806",
  phoneTel: "+9647863388806",
  whatsappNumber: "9647863388806",
  whatsappDisplay: "+964 786 338 8806",
  facebook: "https://www.facebook.com/profile.php?id=61550095605807",
  address: "بغداد، العراق",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "جميع المنتجات" },
  { href: "/categories", label: "الأقسام" },
  { href: "/gallery", label: "معرض الصور" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
];

export const GOVERNORATES = [
  "بغداد",
  "نينوى",
  "البصرة",
  "أربيل",
  "السليمانية",
  "دهوك",
  "كركوك",
  "الأنبار",
  "ديالى",
  "صلاح الدين",
  "بابل",
  "كربلاء",
  "النجف",
  "القادسية",
  "واسط",
  "ميسان",
  "ذي قار",
  "المثنى",
];
