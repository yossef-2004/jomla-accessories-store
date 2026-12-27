import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-blue-700">404</p>
      <h1 className="mt-4 text-2xl font-extrabold">الصفحة غير موجودة</h1>
      <p className="mt-2 text-slate-500">ربما تم نقل الصفحة أو أن الرابط غير صحيح.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
          الرئيسية
        </Link>
        <Link href="/products" className="rounded-xl border border-slate-300 px-6 py-3 font-bold hover:border-blue-700">
          المنتجات
        </Link>
      </div>
    </div>
  );
}
