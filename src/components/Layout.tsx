import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  const { pathname, hash, key } = useLocation();
  const anchorKey = hash ? key : "";
  useLayoutEffect(() => {
    if (hash === "#mobile-apps") {
      const section = document.getElementById("mobile-apps");
      if (section) {
        section.scrollIntoView?.();
        section.focus({ preventScroll: true });
        return;
      }
    }
    if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, anchorKey]);
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
