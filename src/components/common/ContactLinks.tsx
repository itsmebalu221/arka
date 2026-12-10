import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppLink } from "./WhatsAppLink";

export function ContactLinks({ location = "contact" }: { location?: "contact" | "footer" }) {
  const { email, whatsapp, whatsappUrl } = site.contact;
  return <address className="contact-links">
    <a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" />{email}</a>
    <WhatsAppLink href={whatsappUrl} location={location}><MessageCircle size={17} aria-hidden="true" />WhatsApp {whatsapp}</WhatsAppLink>
  </address>;
}
