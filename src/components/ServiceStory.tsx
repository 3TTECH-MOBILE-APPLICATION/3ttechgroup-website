import { Link } from "react-router-dom";
import type { Solution } from "../data/site";
import type { Asset } from "../data/media";
import Container from "./Container";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Visual from "./Visual";

const scenes: Partial<Record<Asset, Asset>> = {
  "smart-school": "school-door",
  "smart-farm": "pasture-check",
  "smart-city": "street-visit",
  logistics: "dispatch",
  "trailer-telematics": "trailer-yard",
  commercial: "meeting-room",
  security: "security-desk",
  "care-homes": "care-login",
  "smart-workplace": "workplace-entry",
  industrial: "factory-tablet",
  healthcare: "care-tablet",
};

const links: Partial<Record<Asset, [string, string]>> = {
  "smart-school": ["rfid-reader", "Explore RFID access"],
  "smart-workplace": ["rfid-reader", "See the staff card reader"],
  "smart-farm": ["gps-collar", "See the GPS collar"],
  "care-homes": ["medical-cabinet", "See the cabinet design"],
  "trailer-telematics": ["asset-tracker", "Explore the tracker"],
  logistics: ["asset-tracker", "Explore vehicle tracking"],
  security: ["poe-camera", "Explore CCTV"],
  "smart-city": ["environmental-sensor", "See the sensor"],
  healthcare: ["environmental-sensor", "See the room sensor"],
  commercial: ["electricity-monitor", "Explore electricity monitoring"],
};

export default function ServiceStory({ solution }: { solution: Solution }) {
  const { slug, story, workflow } = solution;
  const image = scenes[slug];
  const product = links[slug];
  return (
    <section className="service-story">
      <Container className="story-pair">
        <div>
          <h2 className="section-title">{story}</h2>
          {image && <Visual name={image} className="story-scene" />}
          <p className="mt-4 text-sm text-muted">Illustrative day · Proposed system</p>
        </div>
        <div>
          <Reveal as="ol" className="day-log">
            {workflow.map(entry => (
              <li key={entry.time}>
                <time>{entry.time}</time>
                <div>
                  <h3 className="text-lg font-semibold">{entry.title}</h3>
                  <p className="mt-1 leading-6 text-muted">{entry.detail}</p>
                </div>
              </li>
            ))}
          </Reveal>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            {product && <Link className="story-link" to={`/shop/product/${product[0]}`}>{product[1]} <Icon name="arrow" size={16} /></Link>}
            {slug === "security" && <Link className="story-link" to="/shop/product/alarm-system">Explore the alarm system <Icon name="arrow" size={16} /></Link>}
            <Link className="story-link" to={`/products/gateway?example=${slug}#mobile-apps`}>Gateway mobile app <Icon name="diagonal" size={16} /></Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
