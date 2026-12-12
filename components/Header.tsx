"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { ThemeToggle } from "./ThemeToggle";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function Header({ overlay = false }: { overlay?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header
      className={`site-header story-header${overlay ? " story-header-overlay" : ""}`}
    >
      <Link
        className="brand story-brand"
        href="/"
        aria-label={`${site.brand} home`}
        onClick={close}
      >
        <span className="brand-logo" aria-hidden="true"><Image src={site.logo} alt="" width={42} height={42} /></span>
        <span>
          {site.brandParts.first} <em>{site.brandParts.second}</em>
        </span>
      </Link>
      <nav
        className={`nav story-nav${open ? " nav-open" : ""}`}
        aria-label={ui.navigation}
      >
        <details className="nav-dropdown">
          <summary>
            {site.header.servicesLabel}
            <span aria-hidden="true">⌄</span>
          </summary>
          <div className="nav-panel">
            <small>{site.header.servicesIntro}</small>
            {site.services.map((service) => (
              <Link
                key={service.number}
                href={`/services/${slugify(service.title)}`}
                onClick={close}
              >
                {service.title}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </details>
        <details className="nav-dropdown">
          <summary>
            {site.header.studioLabel}
            <span aria-hidden="true">⌄</span>
          </summary>
          <div className="nav-panel">
            <small>{site.header.studioIntro}</small>
            {site.header.studioLinks.map((item) => (
              <Link key={item.href} href={item.href} onClick={close}>
                {item.label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </details>
        {site.header.directLinks.map((item) => (
          <Link
            className="story-nav-link"
            key={item.href}
            href={item.href}
            onClick={close}
          >
            {item.label}
          </Link>
        ))}
        <Link
          className="story-nav-link mobile-contact"
          href="/contact"
          onClick={close}
        >
          {site.header.contactLabel}
        </Link>
      </nav>
      <div className="header-actions story-header-actions">
        <ThemeToggle />
        <Link className="nav-cta story-nav-cta" href="/contact">
          {site.header.contactLabel}
          <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="menu-toggle story-menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={ui.toggleMenu}
          onClick={() => setOpen(!open)}
        >
          {open ? ui.close : ui.menu}
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
      </div>
    </header>
  );
}
