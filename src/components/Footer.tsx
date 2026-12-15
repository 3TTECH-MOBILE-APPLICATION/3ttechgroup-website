import Reveal from "./Reveal";
import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <Container className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-semibold">3TTechGroup</p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Connected infrastructure technology and existing engineering services.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Platform</p>
          <Reveal stagger className="mt-4 grid gap-3 text-sm text-white/70">
            <Link to="/solutions">Solutions</Link>
            <Link to="/products/gateway">Gateway</Link>
            <Link to="/products/software">Software preview</Link>
            <Link to="/configure">System configurator</Link>
            <Link to="/technology">Technology</Link>
            <Link to="/compatibility">Compatibility</Link>
          </Reveal>
        </div>
        <div>
          <p className="text-sm font-semibold">Company</p>
          <Reveal stagger className="mt-4 grid gap-3 text-sm text-white/70">
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/products/gateway#mobile-apps">Gateway mobile app</Link>
            <Link to="/partners/installers">Partners</Link>
            <Link to="/contact">Contact</Link>
          </Reveal>
        </div>
        <div>
          <p className="text-sm font-semibold">Shop</p>
          <Reveal stagger className="mt-4 grid gap-3 text-sm text-white/70">
            <Link to="/shop">Browse hardware</Link>
            <Link to="/basket">Quote basket</Link>
            <a href="mailto:support@3ttechgroup.com">support@3ttechgroup.com</a>
          </Reveal>
        </div>
      </Container>
      <Container className="flex justify-between gap-4 pb-7 text-xs text-white/70">
        <span>© 3T Tech Group</span>
        <a href="/licences.html">Licences</a>
      </Container>
    </footer>
  );
}
