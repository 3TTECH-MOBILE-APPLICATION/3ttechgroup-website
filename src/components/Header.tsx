import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Smart home", to: "/solutions/smart-home" },
  { label: "Gateway", to: "/products/gateway" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-warm/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
          aria-label="3TTechGroup home"
        >
          <img
            src="/logo2.png"
            alt=""
            width="44"
            height="44"
            className="h-11 w-11 object-contain"
          />
          <span className="text-lg font-semibold">3TTechGroup</span>
        </Link>

        <button
          type="button"
          className="rounded-md border border-line bg-white px-3 py-2 text-sm font-semibold sm:hidden"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`${isOpen ? "block" : "hidden"} absolute inset-x-0 top-20 border-b border-line bg-warm px-5 py-5 sm:static sm:block sm:border-0 sm:bg-transparent sm:p-0`}
        >
          <ul className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-7">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm font-semibold ${
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-muted hover:text-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
