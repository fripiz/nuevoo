"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { CartLink } from "@/components/CartLink";
import { CONTACT_HREF, NAV_ITEMS, SHOW_CART } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="header__bar container">
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="header__logo">
          <Logo variant="header" />
        </div>

        <nav id="menu" className={`nav ${open ? "nav--open" : ""}`} aria-label="Menu principal">
          <ul className="nav__list">
            {NAV_ITEMS.map((item) => (
              <li
                key={item.href}
                className={`nav__item ${item.children ? "nav__item--parent" : ""} ${
                  item.href === CONTACT_HREF ? "nav__item--contact" : ""
                }`}
              >
                <Link
                  href={item.href}
                  className={`nav__link ${item.highlight ? "nav__link--highlight" : ""}`}
                  onClick={close}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="nav__sub">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="nav__sublink" onClick={close}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <Link href={CONTACT_HREF} className="icon-link header__contact" aria-label="Contact">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 5h16v11H8l-4 4z" />
            </svg>
          </Link>
          {SHOW_CART && <CartLink />}
        </div>
      </div>
    </header>
  );
}
