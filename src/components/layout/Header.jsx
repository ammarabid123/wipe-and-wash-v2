import { useEffect, useState } from "react";
import { IconCalc, IconMenu, IconWhatsApp } from "../../icons.jsx";
import { site } from "../../content.js";

const links = [
  ["#home", "Home"],
  ["#try-it", "Try It Yourself"],
  ["#process", "Our Process"],
  ["#why-choose", "Why Choose Us"],
  ["#reviews", "Reviews"],
  ["#faq", "FAQ"],
  ["#clean-quote", "Contact"],
];

function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/images/logo-600.webp" alt="Wipe & Wash" width="600" height="250" decoding="async" />
    </a>
  );
}

export default function Header({ open, setOpen }) {
  const [active, setActive] = useState("#home");

  // Highlights the menu link of the section that is on screen while scrolling
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    links.forEach(([href]) => {
      const section = document.getElementById(href.slice(1));
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  // The Esc key closes the phone menu
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <header className="topbar">
      <div className="wrap nav">
        <Brand />
        <nav className="navlinks" aria-label="Main">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={active === href ? "active" : undefined}
              aria-current={active === href ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="navactions">
          <a className="btn yellow navbtn" href="#calculator">
            <IconCalc /> Calculate Loss
          </a>
          <a className="green" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
            <IconWhatsApp /> Chat on WhatsApp
          </a>
        </div>
        <button
          className="hamb"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <IconMenu />
        </button>
      </div>
      <nav id="mobile-menu" className={open ? "mobile-menu open" : "mobile-menu"} aria-label="Mobile">
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="#calculator" onClick={() => setOpen(false)}>
          Calculate Loss
        </a>
      </nav>
    </header>
  );
}