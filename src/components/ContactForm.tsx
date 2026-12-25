"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/data";
import { contactFormSchema, type ContactFormValues } from "@/lib/validation";
import { SectionHeader } from "@/components/SectionHeader";
import {
  GmailMark,
  GitHubMark,
  LinkedInMark,
  LeetCodeMark,
  InstagramMark,
  XMark,
} from "@/components/SocialIcons";

type SubmitStatus =
  | { kind: "idle" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>({ kind: "idle" });
  const isSubmittingRef = useRef(false);

  // Auto-dismiss the success message smoothly after 2.8 seconds
  useEffect(() => {
    if (status.kind !== "success") return;
    const timer = window.setTimeout(() => {
      setStatus({ kind: "idle" });
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [status]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    setStatus({ kind: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      let data: { ok?: boolean; message?: string; error?: string } = {};
      try {
        data = (await response.json()) as {
          ok?: boolean;
          message?: string;
          error?: string;
        };
      } catch {
        data = {};
      }

      if (!response.ok || !data.ok) {
        setStatus({
          kind: "error",
          message:
            data.error ||
            "Could not send your message right now. Please email me directly.",
        });
        return;
      }

      setStatus({
        kind: "success",
        message:
          data.message ||
          "Thank you! Your message has been sent. I'll reply soon.",
      });
      reset();
    } catch {
      setStatus({
        kind: "error",
        message:
          "Network error while sending your message. Please try again or email me directly.",
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Neelabh Shukla"
      className="border-t border-border/80 bg-surface pt-20 md:pt-28"
    >
      <div className="studio-container">
        <SectionHeader
          index="08"
          eyebrow="Contact"
          title="Start a conversation"
          handNote="say hello"
          centerOnMobile
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial CTA & Direct Links */}
          <div className="flex flex-col lg:col-span-5">
            <div className="text-center lg:text-left">
              <p className="font-hand text-accent text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] font-semibold">
                Let&apos;s build something meaningful together.
              </p>

              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-text-secondary lg:mx-0">
                Whether you have a product idea, internship opportunity, open-source collaboration, or just want to talk engineering — my inbox is open.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3.5 transition-colors hover:border-accent"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <GmailMark className="h-4 w-4 shrink-0" />
                    <span className="truncate font-mono text-xs text-foreground sm:text-[13px]">
                      {SITE_CONFIG.email}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-border/80 pt-6">
              <div className="mb-3 text-center font-mono text-[10px] tracking-[0.16em] text-text-muted uppercase lg:text-left">
                Elsewhere on the web
              </div>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 lg:justify-start lg:gap-3">
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <GitHubMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <LinkedInMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={SITE_CONFIG.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <LeetCodeMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <InstagramMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_CONFIG.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent sm:gap-2 sm:px-4 sm:py-2 sm:text-sm"
                >
                  <XMark className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span>X</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Resend Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-busy={isSubmitting}
              className="rounded-2xl border border-border bg-background p-6 shadow-[0_18px_46px_rgba(37,37,37,0.04)] sm:p-8 md:p-9"
            >
              {/* Honeypot anti-spam trap (hidden from real users & screen readers) */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] font-medium tracking-[0.12em] text-text-secondary uppercase"
                  >
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-text-muted/80 transition-colors focus:border-accent focus:outline-none"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#A93F2B] dark:text-[#F09A89]"
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] font-medium tracking-[0.12em] text-text-secondary uppercase"
                  >
                    Email Address <span className="text-accent">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-text-muted/80 transition-colors focus:border-accent focus:outline-none"
                    {...register("email")}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#A93F2B] dark:text-[#F09A89]"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[11px] font-medium tracking-[0.12em] text-text-secondary uppercase"
                >
                  Subject <span className="text-accent">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project inquiry, opportunity, or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-text-muted/80 transition-colors focus:border-accent focus:outline-none"
                  {...register("subject")}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#A93F2B]"
                  >
                    {errors.subject.message}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] font-medium tracking-[0.12em] text-text-secondary uppercase"
                >
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your idea, project, or opportunity..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className="w-full resize-y rounded-xl border border-border bg-surface px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-text-muted/80 transition-colors focus:border-accent focus:outline-none"
                  {...register("message")}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-[#A93F2B]"
                  >
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* Accessible animated status banner */}
              <AnimatePresence mode="wait">
                {status.kind !== "idle" && (
                  <motion.div
                    key={status.kind}
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${status.kind === "success"
                      ? "border-success/40 bg-success/10 text-[#2E4B33] dark:text-[#A9CBA7]"
                      : "border-[#C75A44]/40 bg-[#C75A44]/10 text-[#7E2D1D] dark:text-[#F4ADA0]"
                      }`}
                  >
                    {status.kind === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A93F2B] dark:text-[#F09A89]" />
                    )}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(184,92,112,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Full-width closing greeting banner */}
      <div className="mt-10 w-full border-t border-border/80 bg-background py-6 md:mt-12 md:py-7">
        <div className="studio-container text-center">
          <p className="font-hand text-accent text-[clamp(1.4rem,2.4vw,1.85rem)] leading-tight font-semibold">
            Thanks for stopping by!
          </p>
          <p className="mt-1.5 w-full text-sm leading-relaxed text-text-secondary">
            Always open to meaningful conversations, exciting opportunities, and building something impactful together.
          </p>
          <p className="mt-2 font-hand text-foreground/85 text-lg leading-none">
            — Warm regards, Neelabh
          </p>
        </div>
      </div>
    </section>
  );
}
