import Image from "next/image";
import { BUSINESS_INFO } from "@/data/business";

export function FloatingWhatsAppButton() {
  return (
    <a
      href={BUSINESS_INFO.whatsappPrefillHref(
        "Hello Balaji Tree Cutting Services, I would like to enquire about tree cutting / removal services in Hyderabad."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book Now on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 hidden flex-col items-center justify-center gap-1.5 rounded-lg border border-[#D9A441]/55 bg-[#315C3B] px-3 py-2.5 text-center text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#D9A441] hover:bg-[#14251B] hover:shadow-2xl md:flex"
    >
      <span className="flex h-10 w-11 items-center justify-center rounded-md bg-white/95 p-1 shadow-xs transition-transform duration-300 group-hover:scale-105">
        <Image
          src="/images/balaji-tree-mark.png"
          alt="Balaji Tree Mark"
          width={40}
          height={38}
          className="h-full w-auto object-contain"
        />
      </span>
      <span className="text-[10px] font-bold uppercase leading-tight tracking-[0.14em] text-[#F5F3EC]">
        Book on
        <br />
        WhatsApp
      </span>
    </a>
  );
}
