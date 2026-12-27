import type { Metadata } from "next";
import { CheckoutForm } from "@/components/CheckoutForm";
import { PageHero } from "@/components/Section";

export const metadata: Metadata = {
  title: "إتمام الطلب",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHero title="إتمام الطلب" subtitle="أدخل بياناتك ثم أرسل الطلب مباشرةً إلى واتساب المتجر." />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <CheckoutForm />
      </div>
    </>
  );
}
