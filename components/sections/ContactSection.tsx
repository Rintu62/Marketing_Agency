"use client";

import { useState, useEffect, useRef } from "react";
import Script from "next/script";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MapPin, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { contactSchema, type ContactFormValues } from "@/lib/validation";
import { PillButton } from "@/components/ui/PillButton";
import { StarburstAccent } from "@/components/ui/ServiceIllustration";
import { Reveal } from "@/components/ui/MotionPrimitives";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function ContactSection({ defaultService }: { defaultService?: string }) {
  const { contactSection, company, services } = siteConfig;
  const rawTurnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const turnstileSiteKey =
    rawTurnstileKey && !/^0x4A{10,}$/.test(rawTurnstileKey)
      ? rawTurnstileKey
      : undefined;
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());

  const [submitState, setSubmitState] = useState<{
    status: "idle" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      serviceType: defaultService || "",
      message: "",
      turnstileToken: "",
      websiteUrl: "",
    },
  });

  function renderTurnstile() {
    if (!turnstileSiteKey || !turnstileRef.current || !window.turnstile) return;
    if (widgetIdRef.current) return;

    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: turnstileSiteKey,
      callback: (token: string) => setValue("turnstileToken", token),
      "expired-callback": () => setValue("turnstileToken", ""),
      "error-callback": () => setValue("turnstileToken", ""),
    });
  }

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    renderTurnstile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onSubmit(values: ContactFormValues) {
    setSubmitState({ status: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formLoadedAt: formLoadedAtRef.current,
        }),
      });

      const result = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: result.error ?? "Could not send your request. Please check your details.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          result.message ??
          "Thank you! Your inquiry is saved and our team will reply within one business day.",
      });
      reset();
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.reset(widgetIdRef.current);
      }
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error while sending. Please try again shortly.",
      });
    }
  }

  return (
    <section id="contact-form" className="bg-card py-20 sm:py-24">
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={renderTurnstile}
        />
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <StarburstAccent className="absolute -left-10 top-12 hidden h-6 w-6 text-accent md:block" />
          <StarburstAccent className="absolute -right-10 top-2 hidden h-6 w-6 text-accent md:block" />

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {contactSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {contactSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Brand Info Panel */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-card bg-brand p-8 text-white shadow-card sm:p-10">
              <div>
                <h3 className="text-2xl font-bold">{contactSection.infoTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {contactSection.infoDescription}
                </p>

                <hr className="my-8 border-white/20" />

                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-base font-bold">Our Location</p>
                      <p className="mt-1 text-sm text-white/85">
                        {company.addressLine1}
                        <br />
                        {company.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#1F5D4A]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-base font-bold">Phone Number</p>
                      <div className="mt-1 space-y-0.5 text-sm text-white/85">
                        {company.phones.map((phone) => (
                          <p key={phone}>
                            <a
                              href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                              className="hover:underline"
                            >
                              {phone}
                            </a>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-base font-bold">Email Address</p>
                      <div className="mt-1 space-y-0.5 text-sm text-white/85">
                        {company.emails.map((email) => (
                          <p key={email}>
                            <a href={`mailto:${email}`} className="hover:underline">
                              {email}
                            </a>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-10 text-xs text-white/75">{company.hours}</p>
            </div>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="h-full rounded-card border border-line bg-canvas p-8 shadow-soft sm:p-10">
              <h3 className="text-2xl font-bold text-ink">{contactSection.formTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {contactSection.formDescription}
              </p>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="firstName" className="sr-only">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="First Name"
                      autoComplete="given-name"
                      aria-invalid={Boolean(errors.firstName)}
                      {...register("firstName")}
                      className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                    />
                    {errors.firstName && (
                      <p className="mt-1.5 text-xs text-accent">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="sr-only">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Last Name"
                      autoComplete="family-name"
                      aria-invalid={Boolean(errors.lastName)}
                      {...register("lastName")}
                      className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                    />
                    {errors.lastName && (
                      <p className="mt-1.5 text-xs text-accent">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Email Address"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      {...register("email")}
                      className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-accent">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="sr-only">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Phone Number"
                      autoComplete="tel"
                      aria-invalid={Boolean(errors.phone)}
                      {...register("phone")}
                      className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-accent">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="serviceType" className="sr-only">
                    Service Type
                  </label>
                  <select
                    id="serviceType"
                    aria-invalid={Boolean(errors.serviceType)}
                    {...register("serviceType")}
                    className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink focus:border-brand-ink focus:outline-none"
                  >
                    <option value="">Service Type</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceType && (
                    <p className="mt-1.5 text-xs text-accent">
                      {errors.serviceType.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Your Message"
                    aria-invalid={Boolean(errors.message)}
                    {...register("message")}
                    className="w-full rounded-panel border border-line bg-card px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-accent">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Invisible honeypot field for bot detection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteUrl">Website</label>
                  <input
                    id="websiteUrl"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("websiteUrl")}
                  />
                </div>

                {turnstileSiteKey && (
                  <div className="pt-1">
                    <div ref={turnstileRef} />
                  </div>
                )}

                {submitState.status !== "idle" && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 rounded-panel border p-3.5 text-sm ${
                      submitState.status === "success"
                        ? "border-brand-ink/30 bg-brand-soft text-brand-ink"
                        : "border-accent/30 bg-accent-soft text-accent"
                    }`}
                  >
                    {submitState.status === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <span>{submitState.message}</span>
                  </div>
                )}

                <div className="pt-1">
                  <PillButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending Request..." : "Free Consultation"}
                  </PillButton>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
