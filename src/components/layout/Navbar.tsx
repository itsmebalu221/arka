"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Action } from "@/components/common/Action";
import { Brand } from "@/components/common/Brand";
import { navigation } from "@/data/studio";
import "./navigation-light.css";

function currentLocation(path: string, href: string) {
  if (path === href) return "page";
  if (href !== "/" && path.startsWith(`${href}/`)) return "location";
}

export function Navbar() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === path;
  const menuButton = useRef<HTMLButtonElement>(null);
  const desktopNav = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const nav = desktopNav.current;
    if (!nav) return;
    const link = nav.querySelector<HTMLAnchorElement>("a[aria-current]");
    if (!link) {
      delete nav.dataset.lit;
      return;
    }
    function placeLight() {
      if (!nav || !link || !link.offsetWidth) return;
      nav.style.setProperty("--light-center", `${link.offsetLeft + link.offsetWidth / 2}px`);
      nav.style.setProperty("--light-width", `${Math.max(16, link.offsetWidth * .72)}px`);
      nav.dataset.lit = "";
    }
    placeLight();
    const observer = new ResizeObserver(placeLight);
    observer.observe(nav);
    observer.observe(link);
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuPath(null);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);

  return (
    <header className={`site-header ${scrolled || path !== "/" || menuOpen ? "site-header--solid" : ""}`}>
      <div className="shell navbar">
        <Link href="/" prefetch={false} onClick={() => setMenuPath(null)} className="home-logo"><Brand priority /></Link>
        <nav className="desktop-nav" aria-label="Main" ref={desktopNav}>
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} aria-current={currentLocation(path, href)}>{label}</Link>
          ))}
        </nav>
        <Action className="nav-cta" href="/contact#discovery" variant="outline">Start a Project</Action>
        <button className="menu-toggle" ref={menuButton} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuPath(menuOpen ? null : path)}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      <nav className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} id="mobile-navigation" aria-label="Mobile" inert={!menuOpen}>
        <div className="shell mobile-nav-inner">
          {navigation.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} aria-current={currentLocation(path, href)} onClick={() => setMenuPath(null)}>
              {label}
            </Link>
          ))}
          <div onClick={() => setMenuPath(null)}><Action href="/contact#discovery">Start a Project</Action></div>
        </div>
      </nav>
    </header>
  );
}
