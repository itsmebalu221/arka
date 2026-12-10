"use client";

import type { ReactNode } from "react";
import { trackLeadEvent } from "@/lib/analytics";

export function WhatsAppLink({ href, location, children }: {
  href: string;
  location: "contact" | "footer";
  children: ReactNode;
}) {
  return <a href={href} onClick={() => trackLeadEvent({ event: "arka_whatsapp_click", link_location: location })}>{children}</a>;
}
