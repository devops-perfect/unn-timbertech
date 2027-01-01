"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { submitContactInquiry } from "@/lib/contact-service";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FormStatus {
  type: "success" | "error";
  message: string;
  referenceId?: string;
}

const inputBaseClasses =
  "mt-2 block w-full border border-border-grey bg-white px-4 py-3 text-[15px] text-charcoal placeholder:text-muted-text/70 transition-colors focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy";

export function ContactForm() {
  const [status, setStatus] = React.useState<FormStatus | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);
    try {
      const result = await submitContactInquiry(values);
      if (result.success) {
        setStatus({
          type: "success",
          message: result.message,
          referenceId: result.referenceId,
        });
        reset();
      } else {
        setStatus({
          type: "error",
          message: result.message,
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Something went wrong while validating your enquiry. Please try again.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 border border-border-grey bg-white p-6 sm:p-10"
      aria-label="Contact enquiry form"
    >
      {status ? (
        <div
          role={status.type === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 border p-4 text-sm leading-relaxed",
            status.type === "success"
              ? "border-navy/25 bg-off-white text-navy-dark"
              : "border-red-300 bg-red-50 text-red-900"
          )}
        >
          {status.type === "success" ? (
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-navy"
              strokeWidth={1.75}
            />
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
              strokeWidth={1.75}
            />
          )}
          <div>
            <p>{status.message}</p>
            {status.referenceId ? (
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Reference: {status.referenceId}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
          >
            Full Name <span className="text-navy">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            className={cn(
              inputBaseClasses,
              errors.fullName && "border-red-500 focus:border-red-500 focus:ring-red-500"
            )}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-700">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
          >
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Organization or firm (optional)"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "companyName-error" : undefined
            }
            className={inputBaseClasses}
            {...register("companyName")}
          />
          {errors.companyName ? (
            <p id="companyName-error" className="mt-1.5 text-xs text-red-700">
              {errors.companyName.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
          >
            Email Address <span className="text-navy">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(
              inputBaseClasses,
              errors.email && "border-red-500 focus:border-red-500 focus:ring-red-500"
            )}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-red-700">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
          >
            Phone Number <span className="text-navy">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98000 00000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(
              inputBaseClasses,
              errors.phone && "border-red-500 focus:border-red-500 focus:ring-red-500"
            )}
            {...register("phone")}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1.5 text-xs text-red-700">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
        >
          Subject <span className="text-navy">*</span>
        </label>
        <input
          id="subject"
          type="text"
          placeholder="e.g., Wuddsam Plywood / UNN Doors enquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={cn(
            inputBaseClasses,
            errors.subject && "border-red-500 focus:border-red-500 focus:ring-red-500"
          )}
          {...register("subject")}
        />
        {errors.subject ? (
          <p id="subject-error" className="mt-1.5 text-xs text-red-700">
            {errors.subject.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="message"
          className="block font-sans text-xs font-medium uppercase tracking-[0.08em] text-charcoal"
        >
          Message <span className="text-navy">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Share details regarding product requirements, grades, sizes, or project location..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            inputBaseClasses,
            "resize-y",
            errors.message && "border-red-500 focus:border-red-500 focus:ring-red-500"
          )}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-red-700">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-3.5 w-3.5" strokeWidth={1.75} />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
