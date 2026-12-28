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
      ? "Halo Optivweb, saya ingin konsultasi soal website."
      : "Hi Optivweb, I would like to consult about a website.";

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

  const fieldClass =
    "w-full rounded-xl border border-line bg-white/70 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <section id="kontak" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <Reveal>
        <div className="glass grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-extrabold leading-[1.15] tracking-tight text-ink text-balance">
              {t.contact.title}
            </h2>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              {t.contact.subtitle}
            </p>

            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-deep"
            >
              <Icon name="chat" size={18} />
              {t.contact.whatsapp}
            </a>

            <ul className="mt-7 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 font-medium text-muted transition-colors hover:text-ink"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon name="mail" size={16} />
                  </span>
                  {siteConfig.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 font-medium text-muted">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon name="map-pin" size={16} />
                </span>
                {siteConfig.location}
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-bold text-ink">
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
                <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-ink">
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
                <label htmlFor="phone" className="mb-1.5 block text-xs font-bold text-ink">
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
                <label htmlFor="service" className="mb-1.5 block text-xs font-bold text-ink">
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
              <label htmlFor="message" className="mb-1.5 block text-xs font-bold text-ink">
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" ? f.sending : f.submit}
              {status === "sending" ? null : <Icon name="send" size={16} />}
            </button>

            <div aria-live="polite" className="min-h-0">
              {status === "success" ? (
                <p className="rounded-xl border border-brand/20 bg-brand/10 px-4 py-3 text-sm font-medium text-brand-deep">
                  {f.success}
                </p>
              ) : null}
              {status === "error" ? (
                <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {f.error}
                </p>
              ) : null}
              {status === "fallback" ? (
                <p className="rounded-xl border border-accent/30 bg-accent-soft/50 px-4 py-3 text-sm font-medium text-ink">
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
