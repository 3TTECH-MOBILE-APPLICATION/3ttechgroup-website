import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navigation } from "../data/site";
import { useBasket } from "../context/BasketContext";
import Container from "./Container";
import Icon from "./Icon";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/+$/, "").toLowerCase();
  const companySection = ["/about", "/companies", "/services"].includes(path);
  const currentSection = navigation.find(item =>
    [item.to, ...item.items.map(child => child.to)].some(to => path === to || path + hash === to || path.startsWith(to + "/")) ||
    (item.to === "/shop" && ["/basket", "/checkout"].includes(path))
  );
  const { count } = useBasket();

  function closeMenu() {
    setIsOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    function outside(event: Event) {
      if (!headerRef.current?.contains(event.target as Node)) closeMenu();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !headerRef.current?.contains(document.activeElement)) return;
      headerRef.current.querySelector<HTMLButtonElement>("button[aria-expanded=true]")?.focus();
      closeMenu();
    }
    const breakpoint = window.matchMedia?.("(min-width: 1024px)");
    breakpoint?.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      breakpoint?.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  useEffect(closeMenu, [pathname, hash]);

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-50 border-b border-line bg-white">
      <Container className="flex items-center justify-between gap-4">
        <Link className="wordmark" to="/" onClick={closeMenu} aria-label="3TTechGroup home">
          <img src="/logo_small.png" alt="" width="35" height="42" />
          3T Tech Group
        </Link>
        <button className="order-last p-2 lg:hidden" aria-label={isOpen ? "Close menu" : "Menu"}
          aria-expanded={isOpen} aria-controls="primary-navigation"
          onClick={() => isOpen ? closeMenu() : setIsOpen(true)}>
          <Icon name={isOpen ? "close" : "menu"} />
        </button>
        <nav id="primary-navigation" aria-label="Primary navigation" className={isOpen ? "block" : "hidden lg:block"}>
          <ul className="lg:flex lg:items-center">
            {navigation.map(item => {
              const active = item.label === openMenu;
              return (
                <li key={item.label} className="relative">
                  <button className="nav-item" aria-expanded={active} aria-controls={`menu-${item.label}`}
                    aria-current={currentSection === item ? "location" : undefined}
                    onClick={() => setOpenMenu(active ? null : item.label)}>
                    {item.label}
                    <span aria-hidden="true" className={active ? "rotate-45" : ""}>
                      <Icon name="chevron" size={15} />
                    </span>
                  </button>
                  <div id={`menu-${item.label}`} aria-hidden={!active}
                    className={`flyout grid ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="min-h-0 overflow-hidden">
                      <div className="p-4">
                        <Link tabIndex={active ? 0 : -1} className="flex items-center justify-between border-b border-line pb-3 font-semibold"
                          onClick={closeMenu} to={item.to}>{item.label} overview <Icon name="arrow" size={16} /></Link>
                        <div className="mt-2 grid grid-cols-2 gap-x-3">
                          {item.items.map(child => (
                            <NavLink end key={child.to} aria-current={(child.to.includes("#") || hash === "#mobile-apps") && path + hash !== child.to ? false : "page"} tabIndex={active ? 0 : -1} className="py-2.5 text-muted"
                              onClick={closeMenu} to={child.to}>{child.label}</NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
            <li><NavLink className="nav-item" to="/about" onClick={closeMenu}
              data-section={companySection || undefined}>Company</NavLink></li>
            <li className="lg:hidden"><NavLink className="nav-item" to="/contact" onClick={closeMenu}>Contact us</NavLink></li>
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-5 lg:ml-0">
          <NavLink to="/basket" className="nav-basket relative rounded-lg p-2" aria-label={`Basket, ${count} ${count === 1 ? "item" : "items"}`} onClick={closeMenu}>
            <Icon name="bag" size={21} />
            {!!count && <span className="absolute right-0 top-0 rounded-full bg-brand-600 px-1 text-xs text-white">{count}</span>}
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu} className="nav-contact hidden items-center gap-3 rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white lg:flex">
            Contact us <Icon name="diagonal" size={16} />
          </NavLink>
        </div>
      </Container>
    </header>
  );
}
