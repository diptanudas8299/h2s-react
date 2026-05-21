import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./Button.jsx";
import { NAV_LINKS } from "../data/content.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar__inner" aria-label="Primary">
        <a href="#" className="navbar__logo" aria-label="H2S Home">H2S</a>

        <ul className="navbar__links">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="navbar__link">{link.label}</a>
            </li>
          ))}
        </ul>

        <Button as="a" href="#register" variant="primary" className="btn--nav-signin">
          Sign In
        </Button>

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="navbar__mobile">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={closeMenu}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
