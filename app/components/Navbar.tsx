"use client";

import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { label: "COMUNIDAD", href: "#comunidad" },
  { label: "RECURSOS", href: "#recursos" },
  { label: "EVENTOS", href: "#eventos" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function handleClick(href: string) {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f0d]/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-8 py-5 md:px-12 lg:px-16">
        <a href="/" className="flex items-center">
          <Image
            src="/zeek navbar.png"
            alt="Zeek logo"
            width={160}
            height={40}
            priority
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleClick(link.href)}
                className="cursor-pointer text-sm font-medium tracking-widest text-white transition-colors hover:text-emerald-400"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="flex cursor-pointer flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-all duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-all duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${open ? "max-h-60" : "max-h-0"}`}
      >
        <ul className="flex flex-col gap-4 px-8 pb-6">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleClick(link.href)}
                className="cursor-pointer text-sm font-medium tracking-widest text-white transition-colors hover:text-emerald-400"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
