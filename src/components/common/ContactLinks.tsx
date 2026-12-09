import { Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function ContactLinks() {
  const { email, whatsapp, whatsappUrl } = site.contact;
  return <address className="contact-links">
    <a href={`mailto:${email}`}><Mail size={17} aria-hidden="true" />{email}</a>
    <a href={whatsappUrl}><MessageCircle size={17} aria-hidden="true" />WhatsApp {whatsapp}</a>
  </address>;
}
