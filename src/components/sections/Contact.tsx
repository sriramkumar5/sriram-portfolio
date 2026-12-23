"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";
import { gsap, registerGsap, prefersReducedMotion } from "@/lib/gsap";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string>("");

  useEffect(() => {
    registerGsap();
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-contact-reveal]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 76%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) next.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatusMessage("");
      return;
    }

    // Honest mailto fallback until an email API (e.g. Resend) is configured.
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${portfolio.personal.email}?subject=${subject}&body=${body}`;

    setStatusMessage(
      "Opening your default email application to send this message directly. No server-side submission has been performed."
    );
  };

  const inputBase =
    "w-full rounded-sm border border-[#d4af37]/20 bg-[#111111] px-4 py-3 text-sm text-[#f5f3ee] placeholder:text-[#6e6a61] transition-colors focus:border-[#f2d06b] focus:outline-none focus:ring-1 focus:ring-[#f2d06b]";

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0a0a0a] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="gold-divider mb-20" />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contact Info */}
          <div className="lg:col-span-5" data-contact-reveal>
            <SectionHeader
              index="06"
              label="Let's Connect"
              title="Let's build something exceptional."
              description="Have an idea, a project or an opportunity? Let's connect and turn it into something meaningful."
            />

            <div className="space-y-5 border-t border-[#d4af37]/15 pt-8">
              <a
                href={`mailto:${portfolio.personal.email}`}
                className="group flex items-center gap-4 text-sm text-[#f5f3ee]/85 transition-colors hover:text-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#d4af37]/25 bg-[#111111] text-[#d4af37]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{portfolio.personal.email}</span>
              </a>

              <div className="flex items-center gap-4 text-sm text-[#9a958a]">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#d4af37]/25 bg-[#111111] text-[#d4af37]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>{portfolio.personal.location}</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href={portfolio.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d4af37]/30 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#f5f3ee]/85 uppercase transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={portfolio.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-[#d4af37]/30 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#f5f3ee]/85 uppercase transition-colors hover:border-[#f2d06b] hover:text-[#f2d06b]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Accessible Validated Contact Form */}
          <div className="lg:col-span-7" data-contact-reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-sm border border-[#d4af37]/15 bg-[#111111]/70 p-6 sm:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className={inputBase}
                  />
                  {errors.name ? (
                    <p id="err-name" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className={inputBase}
                  />
                  {errors.email ? (
                    <p id="err-email" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Project inquiry / Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "err-subject" : undefined}
                  className={inputBase}
                />
                {errors.subject ? (
                  <p id="err-subject" className="mt-1.5 text-xs text-red-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#d4af37] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell me about your idea, timeline, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  className={`${inputBase} resize-y`}
                />
                {errors.message ? (
                  <p id="err-message" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-[#d4af37] px-7 py-3.5 font-mono text-[11px] font-medium tracking-[0.2em] text-[#0a0a0a] uppercase transition-colors hover:bg-[#f2d06b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2d06b] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                >
                  <span>Compose Email</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <p className="font-mono text-[10px] tracking-[0.12em] text-[#6e6a61] uppercase">
                  Opens your email client (mailto fallback)
                </p>
              </div>

              {statusMessage ? (
                <p
                  role="status"
                  className="mt-5 rounded-sm border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-3 text-xs leading-relaxed text-[#f2d06b]"
                >
                  {statusMessage}
                </p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
