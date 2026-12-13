import { Camera, CodeXml, Network } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/common/Brand";
import { ContactLinks } from "@/components/common/ContactLinks";
import { site } from "@/lib/site";

const socialIcons = [Network, Camera, CodeXml];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Link href="/"><Brand width={137} /></Link>
            <p>We turn your ideas into what’s next.</p>
            <ContactLinks location="footer" />
          </div>
          <div className="footer-controls">
            <nav aria-label="Footer" className="footer-links">
              <Link href="/services" prefetch={false}>Services</Link><Link href="/pricing" prefetch={false}>Pricing</Link><Link href="/work" prefetch={false}>Portfolio</Link><Link href="/blog" prefetch={false}>Blog</Link><Link href="/about" prefetch={false}>About</Link><Link href="/contact" prefetch={false}>Contact</Link>
            </nav>
            {site.socials.some(({ href }) => href?.startsWith("https://")) && <div className="socials" aria-label="Social profiles">
              {site.socials.map(({ name, href }, index) => {
                const Icon = socialIcons[index];
                return href?.startsWith("https://") ?
                  <a key={name} href={href} aria-label={name} rel="me"><Icon size={17} /></a> :
                  null;
              })}
            </div>}
          </div>
        </div>
        <div className="footer-base">
          <p>© {new Date().getUTCFullYear()} ARKA Technospace</p>
          <div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms and Conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}
