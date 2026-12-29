"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { siteConfig, whatsappLink } from "@/lib/config";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

type Status = "idle" | "sending" | "success" | "error" | "fallback";

const initial = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  website: "",
};

export function Contact() {
  const { lang, t } = useLang();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState<Status>("idle");
  const f = t.contact.form;

  const waMessage =
    lang === "id"
      ? "Halo Optivdev, saya ingin konsultasi soal website."
      : "Hi Optivdev, I would like to consult about a website.";

  const update =
    (key: keyof typeof initial) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; fallback?: boolean }
        | null;

      if (res.ok && data?.ok) {
        setStatus("success");
        setForm(initial);
      } else if (data?.fallback) {
        setStatus("fallback");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = "tm-input";

  return (
    <section id="kontak" className="mx-auto max-w-[1120px] px-4 py-16 sm:px-6 sm:py-20">
      <Reveal>
        <div className="tm-card grid gap-10 rounded-[36px] p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <span className="tm-eyebrow">{t.contact.eyebrow}</span>
            <h2 className="mt-5 font-display text-[clamp(32px,3.6vw,48px)] font-semibold leading-[1.03] tracking-[-0.045em] text-ink text-balance">
              {t.contact.title}
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-[1.5] text-muted">
              {t.contact.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="tm-btn tm-btn-dark"
              >
                <Icon name="chat" size={18} />
                {t.contact.whatsapp}
              </a>
              <a
                href={siteConfig.socials.fastwork}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fastwork"
                className="tm-btn tm-btn-ghost"
              >
                <img
                  src="/tech/fastwork.svg"
                  alt=""
                  width={86}
                  height={22}
                  className="h-[22px] w-auto"
                />
              </a>
            </div>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 font-medium text-muted transition-colors hover:text-ink"
                >
                  <span className="tm-tile tm-tile-soft inline-flex h-9 w-9 items-center justify-center rounded-[12px]">
                    <Icon name="mail" size={16} />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 font-medium text-muted">
                <span className="tm-tile tm-tile-soft inline-flex h-9 w-9 items-center justify-center rounded-[12px]">
                  <Icon name="map-pin" size={16} />
                </span>
                {siteConfig.location}
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink-2">
                  {f.name}
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={120}
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  placeholder={f.namePh}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink-2">
                  {f.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  maxLength={180}
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder={f.emailPh}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-ink-2">
                  {f.phone}
                </label>
                <input
                  id="phone"
                  name="phone"
                  inputMode="tel"
                  maxLength={40}
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder={f.phonePh}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-xs font-semibold text-ink-2">
                  {f.service}
                </label>
                <select
                  id="service"
                  name="service"
                  value={form.service}
                  onChange={update("service")}
                  className={fieldClass}
                >
                  <option value="">{f.service}</option>
                  {f.serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-ink-2">
                {f.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                maxLength={2000}
                value={form.message}
                onChange={update("message")}
                placeholder={f.messagePh}
                className={`${fieldClass} resize-none`}
              />
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={update("website")}
              aria-hidden="true"
              className="hidden"
            />

            <button
              type="submit"
              disabled={status === "sending"}
              className="tm-btn tm-btn-dark tm-btn-block mt-1 disabled:cursor-not-allowed"
            >
              {status === "sending" ? f.sending : f.submit}
              {status === "sending" ? null : <Icon name="send" size={16} />}
            </button>

            <div aria-live="polite" className="min-h-0">
              {status === "success" ? (
                <p className="rounded-[14px] border border-brand/20 bg-brand-tint px-4 py-3 text-sm font-medium text-brand-deep">
                  {f.success}
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rounded-[14px] border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {f.error}
                </p>
              ) : null}
              {status === "fallback" ? (
                <p className="rounded-[14px] border border-accent/30 bg-accent-soft/50 px-4 py-3 text-sm font-medium text-ink">
                  {f.fallback}{" "}
                  <a
                    href={whatsappLink(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand underline"
                  >
                    WhatsApp
                  </a>
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
