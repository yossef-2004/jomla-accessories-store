import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "سلة المشتريات",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <PageHero title="سلة المشتريات" subtitle="راجع منتجاتك وعدّل الكميات قبل إتمام الطلب." />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <CartView />
      </div>
    </>
  );
}
