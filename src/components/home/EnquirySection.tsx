"use client";

import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Reveal";
import {
  BUSINESS_INFO,
  CONFIRMED_SERVICES,
  HYDERABAD_AREAS,
} from "@/data/business";

interface EnquiryFormState {
  fullName: string;
  mobileNumber: string;
  serviceRequired: string;
  location: string;
  description: string;
}

interface EnquiryErrors {
  fullName?: string;
  mobileNumber?: string;
  serviceRequired?: string;
  location?: string;
  description?: string;
}

interface EnquirySectionProps {
  defaultService?: string;
}

export function EnquirySection({ defaultService = "" }: EnquirySectionProps) {
  const [form, setForm] = useState<EnquiryFormState>({
    fullName: "",
    mobileNumber: "",
    serviceRequired: defaultService,
    location: "",
    description: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    whatsappUrl: string;
    webhookDelivered: boolean;
    referenceId: string;
  } | null>(null);

  const validate = (): EnquiryErrors => {
    const nextErrors: EnquiryErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = form.mobileNumber.replace(/\D/g, "");
    const validIndianMobile =
      digits.length === 10 || (digits.length === 12 && digits.startsWith("91"));
    if (!validIndianMobile) {
      nextErrors.mobileNumber = "Please enter a valid 10-digit mobile number.";
    }
    if (!form.serviceRequired.trim()) {
      nextErrors.serviceRequired = "Please select a service.";
    }
    if (form.location.trim().length < 2) {
      nextErrors.location = "Please enter your location in Hyderabad.";
    }
    if (form.description.trim().length < 10) {
      nextErrors.description =
        "Please briefly describe the tree size, location, or requirement.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    // Pre-build WhatsApp URL synchronously so mobile browsers don't block redirect after async fetch
    const fallbackWhatsappUrl = BUSINESS_INFO.whatsappPrefillHref(
      [
        "Hello Balaji Tree Cutting Services,",
        `Name: ${form.fullName.trim()}`,
        `Mobile: ${form.mobileNumber.trim()}`,
        `Service Required: ${form.serviceRequired.trim()}`,
        `Location in Hyderabad: ${form.location.trim()}`,
        `Requirement: ${form.description.trim()}`,
      ].join("\n")
    );
    const popupWindow = window.open("about:blank", "_blank");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        popupWindow?.close();
        setServerError(
          data.error || "Unable to process enquiry. Please call or WhatsApp us."
        );
        return;
      }
      const finalUrl = data.whatsappUrl || fallbackWhatsappUrl;
      setSubmittedResult({
        whatsappUrl: finalUrl,
        webhookDelivered: Boolean(data.webhookDelivered),
        referenceId: data.referenceId,
      });
      if (popupWindow && !popupWindow.closed) {
        popupWindow.location.href = finalUrl;
      } else {
        window.location.href = finalUrl;
      }
    } catch {
      popupWindow?.close();
      setServerError(
        "Network error while sending. You can send your details directly on WhatsApp or call us."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enquiry" className="bg-[#F5F3EC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#315C3B]">
                Contact &amp; Quote Request
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#14251B] sm:text-4xl lg:text-[42px]">
                Request a Free Site Quote in Hyderabad
              </h2>
              <div className="mt-4 h-1 w-16 rounded-full bg-[#D9A441]" />

              <p className="mt-6 text-base leading-relaxed text-[#202522]/80">
                Share your tree-cutting or removal requirement using the form,
                call us directly, or send tree photos on WhatsApp for faster
                evaluation.
              </p>

              <div className="mt-8 space-y-5 rounded-2xl border border-[#14251B]/10 bg-white p-7 shadow-xs">
                <div>
                  <p className="font-serif text-2xl font-semibold text-[#14251B]">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-[#315C3B]">
                    {BUSINESS_INFO.location}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#14251B]/10 pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#315C3B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#202522]/60">
                        Phone
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 block text-base font-bold text-[#14251B] hover:text-[#315C3B]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#315C3B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#202522]/60">
                        WhatsApp
                      </p>
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-base font-bold text-[#14251B] hover:text-[#315C3B]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#315C3B]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#202522]/60">
                        Service Coverage
                      </p>
                      <p className="mt-0.5 text-base font-medium text-[#14251B]">
                        {BUSINESS_INFO.serviceCoverage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <div className="rounded-2xl border border-[#14251B]/10 bg-white p-6 shadow-sm sm:p-10">
                {submittedResult ? (
                  <div className="py-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#315C3B]/15 text-[#315C3B]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 font-serif text-3xl font-semibold text-[#14251B]">
                      Enquiry Prepared ({submittedResult.referenceId})
                    </h3>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#202522]/80">
                      {submittedResult.webhookDelivered
                        ? "Your enquiry has been submitted to our team. For immediate response or to attach site photos, send it directly on WhatsApp below."
                        : "Your enquiry details are validated and formatted. Click below to dispatch them straight to Balaji Tree Cutting Services on WhatsApp, or call us directly."}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={submittedResult.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-md bg-[#315C3B] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#14251B]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                        <span>Send Enquiry on WhatsApp</span>
                      </a>

                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 rounded-md bg-[#D9A441] px-6 py-3.5 text-sm font-bold text-[#14251B] transition-colors hover:bg-[#C49132]"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedResult(null);
                        setForm({
                          fullName: "",
                          mobileNumber: "",
                          serviceRequired: "",
                          location: "",
                          description: "",
                        });
                      }}
                      className="mt-6 text-xs font-semibold text-[#315C3B] underline underline-offset-4 hover:text-[#14251B]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-[#14251B]"
                        >
                          Full Name <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) =>
                            setForm({ ...form, fullName: e.target.value })
                          }
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-md border border-[#14251B]/20 bg-[#F5F3EC]/50 px-4 py-3 text-sm text-[#202522] placeholder:text-[#202522]/45 focus:border-[#315C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315C3B]/20"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="mobileNumber"
                          className="block text-sm font-semibold text-[#14251B]"
                        >
                          Mobile Number <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="mobileNumber"
                          name="mobileNumber"
                          type="tel"
                          required
                          value={form.mobileNumber}
                          onChange={(e) =>
                            setForm({ ...form, mobileNumber: e.target.value })
                          }
                          placeholder="+91 98XXX XXXXX"
                          className="mt-1.5 w-full rounded-md border border-[#14251B]/20 bg-[#F5F3EC]/50 px-4 py-3 text-sm text-[#202522] placeholder:text-[#202522]/45 focus:border-[#315C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315C3B]/20"
                        />
                        {errors.mobileNumber && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.mobileNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="serviceRequired"
                          className="block text-sm font-semibold text-[#14251B]"
                        >
                          Service Required <span className="text-red-700">*</span>
                        </label>
                        <select
                          id="serviceRequired"
                          name="serviceRequired"
                          required
                          value={form.serviceRequired}
                          onChange={(e) =>
                            setForm({ ...form, serviceRequired: e.target.value })
                          }
                          className="mt-1.5 w-full rounded-md border border-[#14251B]/20 bg-[#F5F3EC]/50 px-4 py-3 text-sm text-[#202522] focus:border-[#315C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315C3B]/20"
                        >
                          <option value="">Select a service</option>
                          {CONFIRMED_SERVICES.map((service) => (
                            <option key={service.slug} value={service.title}>
                              {service.title}
                            </option>
                          ))}
                        </select>
                        {errors.serviceRequired && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.serviceRequired}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="location"
                          className="block text-sm font-semibold text-[#14251B]"
                        >
                          Location in Hyderabad{" "}
                          <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="location"
                          name="location"
                          type="text"
                          list="hyderabad-areas"
                          required
                          value={form.location}
                          onChange={(e) =>
                            setForm({ ...form, location: e.target.value })
                          }
                          placeholder="e.g., Madhapur, Kukatpally, Jubilee Hills"
                          className="mt-1.5 w-full rounded-md border border-[#14251B]/20 bg-[#F5F3EC]/50 px-4 py-3 text-sm text-[#202522] placeholder:text-[#202522]/45 focus:border-[#315C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315C3B]/20"
                        />
                        <datalist id="hyderabad-areas">
                          {HYDERABAD_AREAS.map((area) => (
                            <option key={area} value={area} />
                          ))}
                        </datalist>
                        {errors.location && (
                          <p className="mt-1 text-xs font-medium text-red-700">
                            {errors.location}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="description"
                        className="block text-sm font-semibold text-[#14251B]"
                      >
                        Description of Requirement{" "}
                        <span className="text-red-700">*</span>
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows={4}
                        required
                        value={form.description}
                        onChange={(e) =>
                          setForm({ ...form, description: e.target.value })
                        }
                        placeholder="Mention number of trees, approximate height, property type (house/apartment/commercial), and any nearby walls or power lines."
                        className="mt-1.5 w-full rounded-md border border-[#14251B]/20 bg-[#F5F3EC]/50 px-4 py-3 text-sm text-[#202522] placeholder:text-[#202522]/45 focus:border-[#315C3B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#315C3B]/20"
                      />
                      {errors.description && (
                        <p className="mt-1 text-xs font-medium text-red-700">
                          {errors.description}
                        </p>
                      )}
                    </div>

                    {serverError && (
                      <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                        {serverError}
                      </div>
                    )}

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#315C3B] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#14251B] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D9A441]" aria-hidden="true" />
                        <span>
                          {submitting
                            ? "Connecting to WhatsApp..."
                            : "Book Now"}
                        </span>
                      </button>

                      <p className="text-xs text-[#202522]/65">
                        Connects straight to WhatsApp ({BUSINESS_INFO.phoneDisplay})
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
