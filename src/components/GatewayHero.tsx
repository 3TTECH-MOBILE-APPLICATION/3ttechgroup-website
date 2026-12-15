import { useState } from "react";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Icon from "./Icon";
import ProductViewer from "./ProductViewer";
import Visual from "./Visual";

export default function GatewayHero() {
  const [view, setView] = useState(false);
  return (
    <section className="gateway-hero">
      <Container className="gateway-grid">
        <div className="relative z-10">
          <h1 className="enter">
            One gateway. <span>A connected world.</span>
          </h1>
          <p className="intro">
            We’re designing a modular gateway to connect and manage devices locally across homes, businesses and public infrastructure.
          </p>
          <div className="hero-actions">
            <ButtonLink to="/products/gateway">Explore gateway <Icon name="arrow" size={18} /></ButtonLink>
            <button className="action viewer-action" onClick={() => setView(true)}>
              <Icon name="cube" size={19} /> View in 3D
            </button>
          </div>
        </div>
        <figure className="gateway-art">
          <Visual name="universal-gateway" priority sizes="(min-width: 1344px) 690px, (min-width: 768px) 52vw, 100vw" />
        </figure>
      </Container>
      {view && <ProductViewer onDismiss={() => setView(false)} />}
    </section>
  );
}
