// src/components/Contact.tsx
import { useState, type FormEvent } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { site } from "../data/site";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      subject: String(data.get("subject") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""), // honeypot, humans leave empty
    };

    const apiUrl = import.meta.env.VITE_API_URL;

    if (!apiUrl) {
      // No backend configured yet: fall back to the visitor's email app.
      const subject = payload.subject || `Message from ${payload.name}`;
      const body = `${payload.message}\n\n— ${payload.name} (${payload.email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`${apiUrl}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20 disabled:opacity-50";

  return (
    <section id="contact" className="scroll-mt-20 py-12">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
        Contact
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Let's work together
      </h2>
      <p className="mt-3 max-w-2xl leading-snug text-zinc-400">
        I'm open to developer roles and freelance projects. Send a message and
        I'll get back to you.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Direct contact cards */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
            <Mail className="h-5 w-5 text-emerald-400" />
            <p className="mt-3 text-xs font-medium uppercase tracking-widest text-zinc-500">
              Email
            </p>
            <div className="mt-1 flex items-center justify-between gap-2">
              <a
                href={`mailto:${site.email}`}
                className="break-all text-sm font-medium text-zinc-200 hover:text-emerald-300"
              >
                {site.email}
              </a>
              <button
                onClick={copyEmail}
                aria-label="Copy email"
                className="shrink-0 rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5">
            <MapPin className="h-5 w-5 text-emerald-400" />
            <p className="mt-3 text-xs font-medium uppercase tracking-widest text-zinc-500">
              Location
            </p>
            <p className="mt-1 text-sm font-medium text-zinc-200">
              {site.location}
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-4 text-sm font-medium text-zinc-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <Github className="h-5 w-5" /> GitHub
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-zinc-900/60 px-4 py-4 text-sm font-medium text-zinc-200 transition hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              name="name"
              required
              minLength={2}
              placeholder="Your name"
              className={inputClass}
              disabled={status === "sending"}
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Your email"
              className={inputClass}
              disabled={status === "sending"}
            />
          </div>
          <input
            name="subject"
            placeholder="Subject (optional)"
            className={`${inputClass} mt-4`}
            disabled={status === "sending"}
          />
          <textarea
            name="message"
            required
            minLength={10}
            rows={5}
            placeholder="Your message..."
            className={`${inputClass} mt-4 resize-none`}
            disabled={status === "sending"}
          />

          {/* Honeypot: hidden from humans, bots fill it and get ignored */}
          <input
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <Send className="h-4 w-4" />
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

          {status === "sent" && (
            <p className="mt-4 text-sm font-medium text-emerald-300">
              Message sent. Thank you, I will get back to you.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm font-medium text-red-300">
              Something went wrong. Please email me directly at {site.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
