"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";
import { site } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const active = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/research" && pathname.startsWith("/publications"))
      return true;
    if (
      href === "/teaching" &&
      /^\/(subjects|courses|students|activities)(\/|$)/.test(pathname)
    )
      return true;
    return pathname.startsWith(href);
  };
  return (
    <header
      className="academic-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="site-container header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <svg
            aria-hidden="true"
            width="46"
            height="36"
            viewBox="0 0 52 38"
            fill="currentColor"
          >
            <path d="M0 35 15 3h7l15 32h-8L18.5 12 8 35H0Z" />
            <path d="M14 35l3.3-7.5h5L26 35H14ZM26 3h7l11 19V3h7v32h-7.5L26 3Z" />
          </svg>
          <strong>{site.name}</strong>
        </Link>
        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="main-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {site.navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={href === "/contact" ? "btn btn-primary" : undefined}
              aria-current={active(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {href === "/contact" && <Mail size={17} aria-hidden />}
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
