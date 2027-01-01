import type { ContactFormValues } from "@/lib/validations/contact";

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  referenceId?: string;
}

/**
 * Frontend-only contact submission adapter.
 *
 * When SMTP credentials are ready, replace the simulated delay below with:
 *
 *   const res = await fetch("/api/contact", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(values),
 *   });
 *   const data: ContactSubmissionResult = await res.json();
 *   if (!res.ok) throw new Error(data.message);
 *   return data;
 *
 * The corresponding Next.js Route Handler (src/app/api/contact/route.ts) can
 * validate the payload with the shared `contactFormSchema` and send email via
 * Nodemailer without changing any form UI code.
 */
export async function submitContactInquiry(
  values: ContactFormValues
): Promise<ContactSubmissionResult> {
  // Simulate realistic network latency for UX verification during frontend phase
  await new Promise((resolve) => setTimeout(resolve, 750));

  // Deterministic guard ensures valid payload contract is exercised
  if (!values.email || !values.fullName) {
    return {
      success: false,
      message: "Required enquiry details are missing. Please review the form and try again.",
    };
  }

  return {
    success: true,
    referenceId: `UNN-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    message:
      "Thank you for reaching out to UNN Timbertech Pvt. Ltd. Your enquiry has been validated locally. Please note that email delivery will be connected once SMTP integration is enabled.",
  };
}
