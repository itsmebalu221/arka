import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function Action({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: "primary" | "outline" | "text"; className?: string }) {
  const classes = `action action--${variant} ${className}`;
  const label = <>{children}<ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} /></>;
  if (href.startsWith("#")) return <a className={classes} href={href}>{label}</a>;
  return <Link className={classes} href={href} prefetch={false}>{label}</Link>;
}
