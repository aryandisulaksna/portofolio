"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowRight, CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { getT } from "../data/translations";

export default function ContactForm() {
  const { locale } = useLanguage();
  const t = getT(locale);
  const [form, setForm] = useState({ name: "", email: "", kebutuhan: "Peluang kerja", message: "", website: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const [formFocused, setFormFocused] = useState(false);

  useEffect(() => {
    if (!siteKey || !formFocused || typeof window === "undefined") return;
    const renderWidget = () => {
      const w = window as unknown as { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => void } };
      if (w.turnstile && turnstileRef.current && turnstileRef.current.childElementCount === 0) {
        w.turnstile.render(turnstileRef.current, {
          sitekey: siteKey,
          callback: (token: string) => setTurnstileToken(token),
        });
      }
    };
    if (!document.getElementById("cf-turnstile-script")) {
      const script = document.createElement("script");
      script.id = "cf-turnstile-script";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      renderWidget();
    }
  }, [siteKey, formFocused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          kebutuhan: form.kebutuhan,
          message: form.message,
          website: form.website,
          turnstileToken,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrMsg(data.error || t.contact.form.error);
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", kebutuhan: "Peluang kerja", message: "", website: "" });
    } catch {
      setErrMsg(t.contact.form.error);
      setStatus("error");
    }
  };

  const inputClass = "min-h-11 w-full rounded-xl border border-zinc-950/8 bg-zinc-50 px-4 text-zinc-900 outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-all";

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setFormFocused(true)}
      className="grid gap-4 rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
          {t.contact.form.nameLabel}
          <input name="name" value={form.name} onChange={handleChange} required
            className={inputClass} placeholder={t.contact.form.namePlaceholder} />
        </label>
        <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
          {t.contact.form.emailLabel}
          <input name="email" value={form.email} onChange={handleChange} required type="email"
            className={inputClass} placeholder={t.contact.form.emailPlaceholder} />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
        {locale === "en" ? "Topic" : "Kebutuhan"}
        <select name="kebutuhan" value={form.kebutuhan} onChange={handleChange} className={inputClass}>
          <option value="Peluang kerja">{locale === "en" ? "Job opportunity" : "Peluang kerja"}</option>
          <option value="Freelance / project">{locale === "en" ? "Freelance / project" : "Freelance / project"}</option>
          <option value="Kolaborasi">{locale === "en" ? "Collaboration" : "Kolaborasi"}</option>
          <option value="Diskusi teknis">{locale === "en" ? "Technical discussion" : "Diskusi teknis"}</option>
          <option value="Lainnya">{locale === "en" ? "Other" : "Lainnya"}</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
        {t.contact.form.messageLabel}
        <textarea name="message" value={form.message} onChange={handleChange} required maxLength={2000}
          className={`${inputClass} min-h-28 py-3`} placeholder={t.contact.form.messagePlaceholder} />
      </label>

      {siteKey ? (
        <div ref={turnstileRef} className="min-h-[65px]" />
      ) : (
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
      )}

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          <CheckCircle size={18} weight="fill" />
          {t.contact.form.success}
        </div>
      )}
      {status === "error" && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
          <WarningCircle size={18} weight="fill" />
          {errMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3 font-black text-zinc-50 hover:bg-zinc-900 active:scale-95 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <>
            <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            {t.contact.form.sending}
          </>
        ) : (
          <>{t.contact.form.submit} <ArrowRight size={16} weight="bold" /></>
        )}
      </button>
    </form>
  );
}
