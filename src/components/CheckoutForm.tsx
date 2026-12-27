"use client";

import Link from "next/link";
import { useState } from "react";
import { formatIQD } from "@/data/catalog";
import { useCart, type DetailedLine } from "@/lib/cart";
import { GOVERNORATES, SITE, whatsappLink } from "@/lib/site";
import { CartSummary } from "./CartView";
import { WhatsAppIcon } from "./Icons";
import { ProductImage } from "./ProductImage";

type Form = { name: string; phone: string; governorate: string; address: string; notes: string };
type Errors = Partial<Record<keyof Form, string>>;

function buildMessage(f: Form, lines: DetailedLine[], count: number, total: number, unpriced: number) {
  const rows = lines.map((l, i) => {
    const opt = l.option ? ` (${l.product.options?.title ?? "الخيار"}: ${l.option})` : "";
    const price =
      l.unit == null ? "السعر: يُؤكَّد" : `السعر: ${formatIQD(l.unit)} | الإجمالي: ${formatIQD(l.lineTotal ?? 0)}`;
    return `${i + 1}) ${l.product.name}${opt}\n   الكمية: ${l.qty} | ${price}`;
  });
  const totalLine =
    unpriced === lines.length
      ? "المجموع: يُحدد بعد تأكيد الأسعار"
      : `المجموع: ${formatIQD(total)}${unpriced ? ` (+ ${unpriced} منتج بسعر يُؤكَّد)` : ""}`;

  return [
    `🛒 *طلب جديد - ${SITE.name}*`,
    "",
    "*بيانات العميل*",
    `الاسم: ${f.name.trim()}`,
    `الهاتف: ${f.phone.trim()}`,
    `المحافظة: ${f.governorate}`,
    `المنطقة والعنوان: ${f.address.trim()}`,
    `ملاحظات: ${f.notes.trim() || "لا يوجد"}`,
    "",
    "*المنتجات المطلوبة*",
    ...rows,
    "",
    `عدد القطع: ${count}`,
    `*${totalLine}*`,
  ].join("\n");
}

export function CheckoutForm() {
  const { lines, count, total, unpriced, clear } = useCart();
  const [form, setForm] = useState<Form>({ name: "", phone: "", governorate: "بغداد", address: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState<string | null>(null);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (!lines.length && !opened) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <h2 className="text-xl font-extrabold">لا توجد منتجات في السلة</h2>
        <p className="mt-2 text-slate-500">أضف منتجات أولاً ثم عد لإتمام الطلب.</p>
        <Link href="/products" className="mt-6 inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  function validate(): Errors {
    const e: Errors = {};
    if (form.name.trim().length < 3) e.name = "يرجى كتابة الاسم الكامل";
    const digits = form.phone.replace(/[\s\-+()]/g, "");
    if (!/^\d{10,14}$/.test(digits)) e.phone = "أدخل رقم هاتف صحيحاً (10 أرقام على الأقل)";
    if (!form.governorate) e.governorate = "اختر المحافظة";
    if (form.address.trim().length < 5) e.address = "اكتب المنطقة والعنوان بالتفصيل";
    return e;
  }

  function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const url = whatsappLink(buildMessage(form, lines, count, total, unpriced));
    setOpened(url);
    const w = window.open(url, "_blank");
    if (!w) window.location.href = url;
  }

  const input =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";
  const err = (k: keyof Form) => (errors[k] ? "border-red-400" : "border-slate-300");

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-extrabold">بيانات التوصيل</h2>

        <div>
          <label htmlFor="f-name" className="mb-1.5 block text-sm font-bold">
            الاسم الكامل
          </label>
          <input id="f-name" autoComplete="name" value={form.name} onChange={set("name")} className={`${input} ${err("name")}`} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="f-phone" className="mb-1.5 block text-sm font-bold">
              رقم الهاتف
            </label>
            <input
              id="f-phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              inputMode="tel"
              placeholder="07xx xxx xxxx"
              value={form.phone}
              onChange={set("phone")}
              className={`${input} text-start ${err("phone")}`}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="f-governorate" className="mb-1.5 block text-sm font-bold">
              المحافظة
            </label>
            <select id="f-governorate" value={form.governorate} onChange={set("governorate")} className={`${input} ${err("governorate")}`}>
              {GOVERNORATES.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="f-address" className="mb-1.5 block text-sm font-bold">
            المنطقة والعنوان
          </label>
          <input
            id="f-address"
            autoComplete="street-address"
            placeholder="المنطقة، الشارع، أقرب نقطة دالة"
            value={form.address}
            onChange={set("address")}
            className={`${input} ${err("address")}`}
            aria-invalid={!!errors.address}
          />
          {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
        </div>

        <div>
          <label htmlFor="f-notes" className="mb-1.5 block text-sm font-bold">
            ملاحظات الطلب <span className="font-normal text-slate-400">(اختياري)</span>
          </label>
          <textarea id="f-notes" rows={3} value={form.notes} onChange={set("notes")} className={`${input} border-slate-300`} />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600"
        >
          <WhatsAppIcon className="text-2xl" /> إرسال الطلب عبر واتساب
        </button>
        <p className="text-xs leading-6 text-slate-500">
          عند الضغط سيُفتح واتساب برسالة جاهزة تحتوي تفاصيل طلبك، ولا يُرسل الطلب إلا بعد ضغطك زر الإرسال داخل واتساب. بياناتك لا
          تُحفظ على موقعنا.
        </p>

        {opened && (
          <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-7 text-emerald-900">
            <p className="font-bold">تم فتح واتساب برسالة الطلب.</p>
            <p>
              لم يكتمل الطلب بعد: اضغط «إرسال» داخل واتساب. إن لم يفتح التطبيق{" "}
              <a href={opened} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                اضغط هنا لفتحه مجدداً
              </a>
              .
            </p>
            <button type="button" onClick={() => { clear(); setOpened(null); }} className="mt-2 font-bold text-emerald-800 underline">
              أرسلتُ الطلب — أفرغ السلة
            </button>
          </div>
        )}
      </form>

      <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-40">
        <h2 className="mb-4 text-lg font-extrabold">المنتجات المطلوبة</h2>
        <ul className="mb-5 max-h-80 space-y-3 overflow-auto pe-1">
          {lines.map((l) => (
            <li key={`${l.slug}|${l.option ?? ""}`} className="flex gap-3 text-sm">
              <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                <ProductImage id={l.product.images[0]} alt={l.product.name} sizes="56px" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 font-bold leading-snug">{l.product.name}</p>
                {l.option && <p className="text-xs text-slate-500">{l.option}</p>}
                <p className="mt-1 text-xs text-slate-600">
                  {l.qty} × {l.unit == null ? "السعر عند الطلب" : formatIQD(l.unit)}
                </p>
              </div>
              <strong className="shrink-0 text-xs text-blue-800">{l.lineTotal == null ? "—" : formatIQD(l.lineTotal)}</strong>
            </li>
          ))}
        </ul>
        <CartSummary compact />
        <Link href="/cart" className="mt-4 block text-center text-sm font-bold text-slate-600 hover:text-blue-700">
          تعديل السلة
        </Link>
      </aside>
    </div>
  );
}
