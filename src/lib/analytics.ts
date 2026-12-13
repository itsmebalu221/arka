type LeadEvent =
  | { event: "arka_enquiry_success" | "arka_quote_start"; form_location: "home" | "contact" | "estimator" }
  | { event: "arka_whatsapp_click"; link_location: "contact" | "footer" }
  | { event: "arka_calculator_start" | "arka_calculator_complete" | "arka_pricing_view" | "arka_service_view" | "arka_case_view" };

let acquisition: { landing_path: string; referral_group: string } | undefined;

export function recordLanding(path: string, paths: string[]) {
  if (acquisition) return;
  const host = URL.canParse(document.referrer) ? new URL(document.referrer).hostname : "";
  const paid = ["gclid", "msclkid"].some(key => new URLSearchParams(location.search).has(key));
  const search = /^(www\.)?(google\.(com|co.in|ae|co.uk)|bing\.com|duckduckgo\.com)$/.test(host);
  acquisition = {
    landing_path: paths.includes(path) ? path : "other",
    referral_group: paid ? "ad-click" : search ? "search-referrer" : host ? "other-referrer" : "unknown",
  };
}

export function trackLeadEvent(event: LeadEvent) {
  const analytics = window as Window & { dataLayer?: unknown[] };
  try {
    (analytics.dataLayer ??= []).push({ ...acquisition, ...event });
  } catch {
    // Analytics must never interrupt contact or enquiry confirmation.
  }
}
