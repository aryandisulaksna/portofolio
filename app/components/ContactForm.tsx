"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle, WarningCircle } from "@phosphor-icons/react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", kebutuhan: "Peluang kerja", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errMsg, setErrMsg] = useState("");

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
        body: JSON.stringify({ name: form.name, email: form.email, kebutuhan: form.kebutuhan, message: form.message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrMsg(data.error || "Terjadi kesalahan.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", kebutuhan: "Peluang kerja", message: "" });
    } catch {
      setErrMsg("Gagal mengirim. Coba lagi.");
      setStatus("error");
    }
  };

  const inputClass = "min-h-11 w-full rounded-xl border border-zinc-950/8 bg-zinc-50 px-4 text-zinc-900 outline-none focus:border-forest focus:ring-2 focus:ring-forest/10 transition-all";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-zinc-950/6 bg-white p-5 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
          Nama
          <input name="name" value={form.name} onChange={handleChange} required
            className={inputClass} placeholder="Nama kamu" />
        </label>
        <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
          Email
          <input name="email" value={form.email} onChange={handleChange} required type="email"
            className={inputClass} placeholder="email@domain.com" />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
        Kebutuhan
        <select name="kebutuhan" value={form.kebutuhan} onChange={handleChange} className={inputClass}>
          <option>Peluang kerja</option>
          <option>Freelance / project</option>
          <option>Kolaborasi</option>
          <option>Diskusi teknis</option>
          <option>Lainnya</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-bold text-zinc-700">
        Pesan
        <textarea name="message" value={form.message} onChange={handleChange} required
          className={`${inputClass} min-h-28 py-3`} placeholder="Ceritakan kebutuhanmu..." />
      </label>

      {status === "success" && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
          <CheckCircle size={18} weight="fill" />
          Pesan terkirim! Saya akan balas secepatnya.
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
            Mengirim...
          </>
        ) : (
          <>Kirim pesan <ArrowRight size={16} weight="bold" /></>
        )}
      </button>
    </form>
  );
}
