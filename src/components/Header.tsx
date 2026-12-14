import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../data/site";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  const closeMenu = () => {
    setIsOpen(false);
    setOpenMenu(null);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 640) {
        setIsOpen(false);
        setOpenMenu(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line bg-warm/95 backdrop-blur"
    >
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center"
          aria-label="3TTechGroup home"
        >
          <img
            src="/logo2.png"
            alt="3TTechGroup"
            width="456"
            height="123"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <button
          type="button"
          className="border border-line bg-white px-3 py-2 text-sm font-semibold sm:hidden"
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
          <ul className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
            {navigation.map((item) => (
              <li key={item.to} className="relative">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-semibold text-muted hover:text-ink sm:w-auto"
                  aria-expanded={openMenu === item.label}
                  aria-controls={`menu-${item.label}`}
                  onClick={() =>
                    setOpenMenu((current) =>
                      current === item.label ? null : item.label,
                    )
                  }
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`ml-2 inline-block text-xl leading-none transition-transform duration-200 ${
                      openMenu === item.label ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  id={`menu-${item.label}`}
                  aria-hidden={openMenu !== item.label}
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    openMenu === item.label
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  } sm:absolute sm:left-0 sm:top-full sm:w-96 ${
                    openMenu === item.label
                      ? "sm:translate-y-0"
                      : "sm:-translate-y-2"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="border-l border-line px-3 py-2 sm:border sm:border-line sm:bg-white sm:p-4">
                      <NavLink
                        to={item.to}
                        onClick={closeMenu}
                        className="block border-b border-line py-3 text-sm font-semibold text-ink sm:col-span-2"
                      >
                        Overview
                      </NavLink>
                      <div className="sm:grid sm:grid-cols-2">
                        {item.items.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            onClick={closeMenu}
                            className="block py-3 text-sm text-muted hover:text-ink"
                          >
                            {child.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
            <li>
              <NavLink
                to="/about"
                onClick={closeMenu}
                className="block px-3 py-2 text-sm font-semibold text-muted hover:text-ink"
              >
                Company
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                onClick={closeMenu}
                className="block px-3 py-2 text-sm font-semibold text-muted hover:text-ink"
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
