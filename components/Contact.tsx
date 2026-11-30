"use client";

import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import { type FormEvent, useEffect, useMemo, useState } from "react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

interface FormState {
  name: string;
  business: string;
  email: string;
  phone: string;
  need: string;
  description: string;
}

interface FormErrors {
  name?: string;
  business?: string;
  email?: string;
  description?: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    business: "",
    email: "",
    phone: "",
    need: siteConfig.enquiryOptions[0],
    description: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "submitted" | "fallback_ready" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const hasEndpoint = Boolean(siteConfig.contact.formEndpoint.trim());

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setForm((prev) => ({ ...prev, need: customEvent.detail }));
      }
    };
    window.addEventListener("form01:select-service", onSelectService);
    return () =>
      window.removeEventListener("form01:select-service", onSelectService);
  }, []);

  const formattedMessage = useMemo(() => {
    const lines = [
      `New Website Enquiry — ${siteConfig.brandName}`,
      `Name: ${form.name.trim()}`,
      `Business / Brand: ${form.business.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim() || "Not provided"}`,
      `Need: ${form.need}`,
      ``,
      `Project Brief:`,
      form.description.trim(),
    ];
    return lines.join("\n");
  }, [form]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Project Enquiry: ${form.business.trim() || "Website"} (${form.need})`
    );
    const body = encodeURIComponent(formattedMessage);
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  }, [form.business, form.need, formattedMessage]);

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(formattedMessage);
    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
  }, [formattedMessage]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!form.business.trim()) {
      nextErrors.business = "Please enter your business or brand name.";
    }
    const emailValue = form.email.trim();
    if (!emailValue) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description =
        "Please share a short project description (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!hasEndpoint) {
      setStatus("fallback_ready");
      return;
    }

    try {
      setStatus("submitting");
      const response = await fetch(siteConfig.contact.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Could not submit enquiry.");
      }

      setStatus("submitted");
      setForm({
        name: "",
        business: "",
        email: "",
        phone: "",
        need: siteConfig.enquiryOptions[0],
        description: "",
      });
    } catch {
      setStatus("error");
      setErrorMessage(
        "The form could not be submitted right now. Please use Email or WhatsApp directly."
      );
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E5E2DC] bg-[#171717] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Direct Contact & Expectations */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <SectionHeading
                headingId="contact-heading"
                eyebrow="START A PROJECT"
                title="Have a project in mind? Let's make it real."
                description="Tell us a little about your business and what you need. No pressure, no hard sales pitch—just a clear conversation about scope and next steps."
                dark
              />

              <div className="mt-8 space-y-4 border-t border-white/15 pt-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-lg font-medium text-white transition-colors hover:text-[#FB4616]"
                  >
                    <Mail className="h-4 w-4 text-[#FB4616]" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Phone / WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-2 text-lg font-medium text-white transition-colors hover:text-[#FB4616]"
                  >
                    <MessageSquare className="h-4 w-4 text-[#FB4616]" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B8B4AC] uppercase">
                    Location &amp; Response
                  </p>
                  <p className="mt-1 text-sm text-[#D6D3CB]">
                    {siteConfig.contact.location} ·{" "}
                    {siteConfig.contact.responseExpectation}
                  </p>
                </div>
              </div>
            </div>

            {siteConfig.contact.isPlaceholder ? (
              <div className="mt-8 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs leading-relaxed text-[#D6D3CB]">
                <strong className="font-semibold text-white">Setup notice:</strong>{" "}
                Placeholder contact details are currently active. Update{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#FFE7DE]">
                  data/site.ts
                </code>{" "}
                with your real email, WhatsApp number, and optional{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#FFE7DE]">
                  formEndpoint
                </code>{" "}
                before publishing.
              </div>
            ) : null}
          </div>

          {/* Right Column — Enquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 text-[#171717] shadow-xl sm:p-8 lg:p-10">
              {!hasEndpoint ? (
                <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#FB4616]/25 bg-[#FFE7DE]/60 px-4 py-3 text-xs leading-relaxed text-[#171717]">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong>Direct enquiry mode:</strong> No backend form endpoint
                    is connected yet. Fill in your details below and we will
                    prepare a ready-to-send Email or WhatsApp message for you.
                  </p>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Name <span className="text-[#FB4616]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                    {errors.name ? (
                      <p id="error-name" className="mt-1.5 text-xs font-medium text-[#FB4616]">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Business / brand <span className="text-[#FB4616]">*</span>
                    </label>
                    <input
                      id="contact-business"
                      name="business"
                      type="text"
                      required
                      value={form.business}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, business: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.business)}
                      aria-describedby={
                        errors.business ? "error-business" : undefined
                      }
                      placeholder="Company or studio name"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                    {errors.business ? (
                      <p
                        id="error-business"
                        className="mt-1.5 text-xs font-medium text-[#FB4616]"
                      >
                        {errors.business}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Email <span className="text-[#FB4616]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "error-email" : undefined}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                    {errors.email ? (
                      <p
                        id="error-email"
                        className="mt-1.5 text-xs font-medium text-[#FB4616]"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Phone / WhatsApp{" "}
                      <span className="font-normal text-[#66645F]">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-need"
                    className="block text-sm font-medium text-[#171717]"
                  >
                    What do you need?
                  </label>
                  <select
                    id="contact-need"
                    name="need"
                    value={form.need}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, need: e.target.value }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:bg-white focus:outline-none"
                  >
                    {siteConfig.enquiryOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-description"
                    className="block text-sm font-medium text-[#171717]"
                  >
                    Brief project description <span className="text-[#FB4616]">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, description: e.target.value }))
                    }
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? "error-description" : undefined
                    }
                    placeholder="What does your business do, what pages do you think you need, and when are you hoping to launch?"
                    className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-sm text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none"
                  />
                  {errors.description ? (
                    <p
                      id="error-description"
                      className="mt-1.5 text-xs font-medium text-[#FB4616]"
                    >
                      {errors.description}
                    </p>
                  ) : null}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FB4616] px-6 py-3 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#E03A0E] disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === "submitting"
                        ? "Sending..."
                        : "Send project enquiry"}
                    </span>
                  </button>
                </div>

                {/* Live Feedback Regions */}
                {status === "submitted" ? (
                  <div
                    role="status"
                    className="rounded-xl border border-[#183D32]/25 bg-[#183D32]/10 p-4 text-sm text-[#183D32]"
                  >
                    Thank you. Your enquiry has been sent and we will reply within 1
                    business day.
                  </div>
                ) : null}

                {status === "error" ? (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#FB4616]/30 bg-[#FFE7DE] p-4 text-sm text-[#171717]"
                  >
                    {errorMessage}
                  </div>
                ) : null}

                {status === "fallback_ready" ? (
                  <div
                    role="status"
                    className="rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] p-5"
                  >
                    <p className="text-sm font-semibold text-[#171717]">
                      Your project brief is validated and ready to send
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#66645F]">
                      Because this site does not have an automated form server
                      connected yet, choose a direct channel below to send your
                      prefilled enquiry:
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FB4616]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Send via Email
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#183D32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:opacity-90"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        Send via WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#183D32]" aria-hidden="true" />
                            Copied brief
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy brief
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
