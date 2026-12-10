type LeadEvent =
  | { event: "arka_enquiry_success"; form_location: "home" | "contact" }
  | { event: "arka_whatsapp_click"; link_location: "contact" | "footer" };

export function trackLeadEvent(event: LeadEvent) {
  const analytics = window as Window & { dataLayer?: unknown[] };
  try {
    (analytics.dataLayer ??= []).push(event);
  } catch {
    // Analytics must never interrupt contact or enquiry confirmation.
  }
}
