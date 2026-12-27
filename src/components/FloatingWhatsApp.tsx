import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("مرحباً، أريد الاستفسار عن منتجاتكم.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="fixed bottom-5 start-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-3xl text-white shadow-lg shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-600"
    >
      <WhatsAppIcon />
    </a>
  );
}
