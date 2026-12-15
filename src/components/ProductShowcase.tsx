import { useState } from "react";
import { Link } from "react-router-dom";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Icon from "./Icon";
import ProductViewer from "./ProductViewer";
import Visual from "./Visual";

const gallery = {
  gateway: [
    { image: "gateway-top", label: "Overhead", caption: "A compact hub for local device management." },
    { image: "gateway-front", label: "Ports", caption: "Four proposed Ethernet ports and a bank of status lights. Power delivery remains under review." },
    { image: "gateway-side", label: "Side", caption: "Side vents allow space for airflow. Installation clearances still need testing." },
  ],
  cabinet: [
    { image: "cabinet-room", label: "Full cabinet", caption: "Three glazed panels give staff a view of the shelves with the doors closed." },
    { image: "cabinet-panel", label: "Access panel", caption: "A badge reader and screen could show whether a staff access request was accepted." },
  ],
} as const;

export default function ProductShowcase({ product }: { product: keyof typeof gallery }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const cabinet = product === "cabinet";
  const views = gallery[product];
  const view = views[index];
  return (
    <section className={cabinet ? "cabinet-show" : "gateway-show"}>
      <Container className="show-layout">
        <div>
          <h1 className="story-title">{cabinet ? "Automated medical cabinet" : <>Your local <span>device hub.</span></>}</h1>
          <p className="intro">{cabinet
            ? "Care staff could check when the cabinet was last opened, whether the doors closed and which events need review."
            : "The gateway connects wired devices and wireless sensors on your network. The included 3T mobile app lets you monitor WiFi and check which devices are online."}</p>
          <p className="my-6 text-sm leading-6">{cabinet
            ? "Proposed design for staff access and event logging only. It does not dispense medicines."
            : "Proposed hardware. Final interfaces and compatibility are subject to testing."}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={cabinet ? "/configure?industry=care-homes" : "/configure?device=universal-gateway"}>
              Build your system <Icon name="arrow" size={17} />
            </ButtonLink>
            {cabinet ? <ButtonLink variant="secondary" to="/solutions/care-homes">Explore care homes</ButtonLink> :
              <button className="action border border-white/40 hover:bg-white/10" onClick={() => setOpen(true)}><Icon name="cube" />View in 3D</button>}
          </div>
          {!cabinet && (
            <Link className="mt-6 inline-flex items-center gap-2 font-medium text-violet-200 hover:text-white" to="/products/gateway#mobile-apps">
              Preview the mobile app <Icon name="arrow" size={16} />
            </Link>
          )}
        </div>
        <figure className="show-figure">
          <Visual key={view.image} name={view.image} priority className="show-image enter" sizes="(min-width: 1024px) 690px, 100vw" />
          <div role="group" aria-label="Product views" className="angle-switch">
            {views.map((item, i) => (
              <button key={item.image} aria-pressed={index === i} onClick={() => setIndex(i)}>{item.label}</button>
            ))}
          </div>
          <figcaption className="mt-4 text-center text-sm leading-6" aria-live="polite">{view.caption}</figcaption>
        </figure>
      </Container>
      {open && <ProductViewer onDismiss={() => setOpen(false)} />}
    </section>
  );
}

export function CabinetStory() {
  return (
    <section className="bg-white">
      <Container className="story-pair">
        <Visual name="care-login" className="story-photo" />
        <div>
          <h2 className="section-title">What happened between shifts?</h2>
          <p className="intro">A carer taps the RFID staff card on their lanyard. The cabinet checks access locally and reports door changes to the gateway. The next shift could review those events before following up on any gaps.</p>
          <p className="my-6 leading-7 text-muted">A cabinet event cannot verify that medication was given. Staff would still follow their care home’s medication procedures.</p>
          <Link className="story-link" to="/solutions/care-homes">See the cabinet in the staff room <Icon name="arrow" size={17} /></Link>
        </div>
      </Container>
    </section>
  );
}
