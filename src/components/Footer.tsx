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
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <Link to="/solutions">Solutions</Link>
            <Link to="/products/gateway">Gateway</Link>
            <Link to="/technology">Technology</Link>
            <Link to="/compatibility">Compatibility</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Company</p>
          <div className="mt-4 grid gap-3 text-sm text-white/70">
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/partners/installers">Partners</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Development</p>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Marketplace and checkout pages use clearly identified fixtures.
            Live commerce is disabled.
          </p>
        </div>
      </Container>
    </footer>
  );
}
