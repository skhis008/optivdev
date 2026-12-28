"use client";

import { useLang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/config";

export function WhatsAppFloat() {
  const { lang, t } = useLang();
  const message =
    lang === "id"
      ? "Halo Klinik IT Udinus, saya ingin konsultasi soal website atau integrasi AI."
      : "Hi Klinik IT Udinus, I would like to consult about a website or AI integration.";

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.contact.whatsapp}
      className="tm-wa"
    >
      <span className="tm-wa-bubble">{t.contact.whatsapp}</span>
      <span className="tm-wa-icon">
        <img src="/tech/whatsapp.svg" alt="" width={32} height={32} />
      </span>
    </a>
  );
}
