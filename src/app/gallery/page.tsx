import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/Section";
import { ALL_IMAGE_IDS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "معرض الصور",
  description: "معرض صور حقيقية لمنتجات ومحل الجملة اكسورات موبايل. اضغط على أي صورة لتكبيرها.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="معرض الصور" subtitle={`${ALL_IMAGE_IDS.length} صورة حقيقية من منتجات المحل. اضغط على أي صورة لتكبيرها، وصفِّها حسب القسم.`} />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Gallery />
      </div>
    </>
  );
}
