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

export interface ContactFormState {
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

export function ContactForm({ initialNeed }: { initialNeed?: string }) {
  const defaultNeed =
    initialNeed && siteConfig.enquiryOptions.includes(initialNeed)
      ? initialNeed
      : siteConfig.enquiryOptions[0];

  const [form, setForm] = useState<ContactFormState>({
    name: "",
    business: "",
    email: "",
    phone: "",
    need: defaultNeed,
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
    if (initialNeed && siteConfig.enquiryOptions.includes(initialNeed)) {
      setForm((prev) => ({ ...prev, need: initialNeed }));
    }
  }, [initialNeed]);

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
        let serverMsg = "The form could not be submitted right now.";
        try {
          const body = await response.json();
          if (Array.isArray(body?.message)) {
            serverMsg = body.message.join(" ");
          } else if (typeof body?.message === "string") {
            serverMsg = body.message;
          }
        } catch {}
        throw new Error(serverMsg);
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
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? `${err.message} Please use Email or WhatsApp directly.`
          : "The form could not be submitted right now. Please use Email or WhatsApp directly."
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
    <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 text-[#171717] shadow-sm sm:p-8 lg:p-10">
      {!hasEndpoint ? (
        <div className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#FB4616]/25 bg-[#FFE7DE]/60 px-4 py-3 text-xs leading-relaxed text-[#171717]">
          <AlertCircle
            className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
            aria-hidden="true"
          />
          <p>
            <strong>Direct enquiry mode:</strong> Automated form submission is
            not connected yet. Complete your project details below to validate
            and send immediately via Email or WhatsApp.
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
              maxLength={120}
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
              placeholder="Your full name"
              className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
              maxLength={160}
              value={form.business}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, business: e.target.value }))
              }
              aria-invalid={Boolean(errors.business)}
              aria-describedby={errors.business ? "error-business" : undefined}
              placeholder="Company or studio name"
              className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
              maxLength={254}
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
              placeholder="you@company.com"
              className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
              maxLength={32}
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              placeholder="+91 98XXX XXXXX"
              className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
            className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
            maxLength={3000}
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "error-description" : undefined
            }
            placeholder="What does your business do, what pages or features do you need, and when are you hoping to launch?"
            className="mt-1.5 w-full rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-4 py-3 text-base text-[#171717] placeholder:text-[#66645F]/70 focus:border-[#171717] focus:bg-white focus:outline-none sm:text-sm"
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
              {status === "submitting" ? "Sending..." : "Send project enquiry"}
            </span>
          </button>
        </div>

        {status === "submitted" ? (
          <div
            role="status"
            className="rounded-xl border border-[#183D32]/25 bg-[#183D32]/10 p-4 text-sm text-[#183D32]"
          >
            Thank you. Your enquiry has been received and Vaibhav will respond
            within 1 business day.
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
            className="rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] p-4 sm:p-5"
          >
            <p className="text-sm font-semibold text-[#171717]">
              Your project brief is validated and ready to send
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#66645F]">
              Send your prefilled enquiry directly to Vaibhav via Email or
              WhatsApp, or copy the brief below:
            </p>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <a
                href={mailtoHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FB4616]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send via Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#183D32] px-4 py-2 text-xs font-semibold text-white transition-colors hover:opacity-90"
              >
                <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send via WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-4 py-2 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#183D32]" aria-hidden="true" />
                    <span>Copied brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
