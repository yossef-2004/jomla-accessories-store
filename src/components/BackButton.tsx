"use client";

export function BackButton({ label = "← رجوع" }: { label?: string }) {
  return (
    <button
      onClick={() => {
        if (typeof window !== "undefined") {
          window.history.back();
        }
      }}
      className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 bg-white px-5 py-2.5 text-sm font-black text-slate-700 shadow-sm hover:bg-yellow-100 hover:border-yellow-300 transition"
      aria-label="رجوع"
    >
      {label}
    </button>
  );
}
