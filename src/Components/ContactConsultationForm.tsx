"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { SERVICE_DETAIL_PAGES } from "@/lib/innerPages";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "8b9ec994-7e2a-4620-be25-217b9c1912a7";
const WHATSAPP_URL_BASE = "https://wa.me/919687567294?text=";

export function ContactConsultationForm() {
  const searchParams = useSearchParams();
  const rawService = searchParams.get("service") ?? "";
  const initialService = SERVICE_DETAIL_PAGES.some((s) => s.name === rawService)
    ? rawService
    : "";

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [region, setRegion] = useState<"India" | "International">("India");
  const [selectedServices, setSelectedServices] = useState<string[]>(() =>
    initialService ? [initialService] : []
  );
  const [details, setDetails] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) =>
        prev.includes(initialService) ? prev : [...prev, initialService]
      );
    }
  }, [initialService]);

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const buildBriefText = () => {
    const chosen =
      selectedServices.length > 0
        ? selectedServices.join(", ")
        : "General Digital Consultation";
    return [
      `Project Inquiry — Techno Dorbit`,
      ``,
      `Name: ${name.trim() || "Not specified"}`,
      `Business / Company: ${company.trim() || "Not specified"}`,
      `Email: ${email.trim() || "Not provided"}`,
      `Phone / WhatsApp: ${phone.trim() || "Not provided"}`,
      `Client Location: ${region}`,
      `Interested Services: ${chosen}`,
      ``,
      `Project Goals & Notes:`,
      details.trim() || "Please share initial consultation availability.",
    ].join("\n");
  };

  const validate = () => {
    if (!name.trim()) {
      setErrorMsg("Please enter your name so we know how to address you.");
      return false;
    }
    if (!email.trim() && !phone.trim()) {
      setErrorMsg("Please provide an email address or phone/WhatsApp number.");
      return false;
    }
    setErrorMsg(null);
    return true;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting || !validate()) return;

    setSuccessMsg(null);
    setSubmitting(true);

    const briefText = buildBriefText();
    const whatsappUrl = `${WHATSAPP_URL_BASE}${encodeURIComponent(briefText)}`;
    setLastWhatsappUrl(whatsappUrl);

    // Open WhatsApp synchronously inside the user gesture so browsers do not block the tab
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    const chosenServices =
      selectedServices.length > 0
        ? selectedServices.join(", ")
        : "General Digital Consultation";

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Website Inquiry from ${name.trim()} — Techno Dorbit`,
      from_name: "Techno Dorbit Website",
      name: name.trim(),
      company: company.trim() || "Not specified",
      email: email.trim() || "Not provided",
      phone: phone.trim() || "Not provided",
      region,
      services: chosenServices,
      message: briefText,
    };

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success !== false) {
        setSuccessMsg(
          "Your inquiry has been sent to our Gmail and opened in WhatsApp. We will get back to you shortly!"
        );
        setName("");
        setCompany("");
        setEmail("");
        setPhone("");
        setSelectedServices(initialService ? [initialService] : []);
        setDetails("");
      } else {
        setErrorMsg(
          result.message ||
            "Could not send email automatically. Please try again or continue on WhatsApp."
        );
      }
    } catch {
      setErrorMsg(
        "Network error while sending email. You can still message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative min-w-0 overflow-hidden rounded-[26px] border border-td-cyan/24 bg-td-panel p-5 shadow-[var(--td-card-shadow)] sm:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-td-cyan/55 to-transparent"
      />

      <h2 className="text-[22px] font-medium tracking-[-0.02em] text-td-ink sm:text-[26px]">
        Share your project brief
      </h2>
      <p className="mt-1.5 text-[14px] leading-[1.6] text-td-ink/64">
        Select the services you need and click Send—your inquiry goes straight to our Gmail and WhatsApp.
      </p>

      {/* Services multi-select chips */}
      <div className="mt-6">
        <label className="block text-[13px] font-medium text-td-ink/84">
          Services you are looking for
        </label>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {SERVICE_DETAIL_PAGES.map((service) => {
            const active = selectedServices.includes(service.name);
            return (
              <button
                key={service.slug}
                type="button"
                aria-pressed={active}
                onClick={() => toggleService(service.name)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 ${
                  active
                    ? "border border-td-cyan/60 bg-td-cyan/15 text-td-cyan"
                    : "border border-td-ink/12 bg-td-bg text-td-ink/72 hover:border-td-ink/30 hover:text-td-ink"
                }`}
              >
                {service.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Location selector */}
      <div className="mt-5">
        <label className="block text-[13px] font-medium text-td-ink/84">
          Business region
        </label>
        <div className="mt-2 inline-flex rounded-full border border-td-ink/12 bg-td-bg p-1">
          {(["India", "International"] as const).map((loc) => {
            const active = region === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => setRegion(loc)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "bg-td-ink text-td-btn-ink"
                    : "text-td-ink/65 hover:text-td-ink"
                }`}
              >
                {loc}
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Inputs */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[13px] font-medium text-td-ink/84"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Patel"
            className="mt-1.5 h-11 w-full rounded-xl border border-td-ink/12 bg-td-bg px-3.5 text-[14.5px] text-td-ink placeholder:text-td-ink/40 focus:border-td-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="block text-[13px] font-medium text-td-ink/84"
          >
            Business / Company Name
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-1.5 h-11 w-full rounded-xl border border-td-ink/12 bg-td-bg px-3.5 text-[14.5px] text-td-ink placeholder:text-td-ink/40 focus:border-td-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[13px] font-medium text-td-ink/84"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 h-11 w-full rounded-xl border border-td-ink/12 bg-td-bg px-3.5 text-[14.5px] text-td-ink placeholder:text-td-ink/40 focus:border-td-cyan focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[13px] font-medium text-td-ink/84"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className="mt-1.5 h-11 w-full rounded-xl border border-td-ink/12 bg-td-bg px-3.5 text-[14.5px] text-td-ink placeholder:text-td-ink/40 focus:border-td-cyan focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="contact-details"
          className="block text-[13px] font-medium text-td-ink/84"
        >
          Project Details &amp; Goals
        </label>
        <textarea
          id="contact-details"
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tell us briefly what you want to build, redesign or promote..."
          className="mt-1.5 w-full rounded-xl border border-td-ink/12 bg-td-bg p-3.5 text-[14.5px] leading-[1.6] text-td-ink placeholder:text-td-ink/40 focus:border-td-cyan focus:outline-none"
        />
      </div>

      {errorMsg && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2.5 text-[13.5px] text-amber-600 dark:text-amber-200"
        >
          {errorMsg}
        </p>
      )}

      {successMsg && (
        <div
          role="status"
          className="mt-4 flex flex-col gap-1.5 rounded-xl border border-td-aqua/40 bg-td-aqua/10 px-4 py-3 text-[13.5px] text-td-aqua"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{successMsg}</span>
          </div>
          {lastWhatsappUrl && (
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-6 text-[12.5px] font-medium text-td-cyan underline underline-offset-4 hover:text-td-aqua"
            >
              WhatsApp didn&apos;t open? Click here to send on WhatsApp &rarr;
            </a>
          )}
        </div>
      )}

      {/* Single Primary Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-td-ink px-7 text-[15px] font-medium text-td-btn-ink shadow-[0_12px_30px_rgba(3,7,18,0.22)] transition-all duration-200 hover:bg-td-cyan hover:text-td-btn-ink disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              <span>Send</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-4 text-[12.5px] leading-relaxed text-td-ink/55">
        By sharing your brief, you acknowledge our{" "}
        <Link
          href="/privacy-policy"
          className="text-td-cyan underline-offset-4 hover:underline"
        >
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/terms-and-conditions"
          className="text-td-cyan underline-offset-4 hover:underline"
        >
          Terms &amp; Conditions
        </Link>
        .
      </p>
    </form>
  );
}
