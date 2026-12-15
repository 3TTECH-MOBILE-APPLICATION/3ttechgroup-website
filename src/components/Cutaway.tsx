import { useState } from "react";
import { Link } from "react-router-dom";
import { connectedDevices, homeControls } from "../data/site";
import type { Asset } from "../data/media";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Icon from "./Icon";
import Visual from "./Visual";

type Placement = {
  slug: Asset; name: string; area: string; x: number; y: number;
  summary: string; connection: string; power: string;
};

const gateway = {
  slug: "universal-gateway", name: "Gateway", summary: "The proposed gateway would keep events on site. Remote access would need separate approval.",
  connection: "Local network", power: "Mains adapter under review",
} as const;
const door = {
  slug: "door-sensor", name: "Door contact", summary: "A magnetic contact could report when the door opens and closes, even when internet access is unavailable.",
  connection: "Local wireless link", power: "Battery",
} as const;
const [bulb, socket, cabinet] = connectedDevices;
const [thermostat, meter, cooling] = homeControls;
const plans: Record<"smart-home" | "care-homes", Placement[]> = {
  "smart-home": [
    { ...bulb, area: "Living room", x: 13, y: 56 },
    { ...socket, area: "Study lamp", x: 83, y: 61 },
    { ...door, area: "Entrance", x: 75, y: 19 },
    { ...thermostat, area: "Hall", x: 57, y: 65 },
    { ...meter, area: "Utility cupboard", x: 89, y: 31 },
    { ...cooling, area: "Study", x: 71, y: 49 },
    { ...gateway, area: "Kitchen", x: 56, y: 35 },
  ],
  "care-homes": [
    { ...cabinet, name: cabinet.shortName, area: "Staff store", x: 86, y: 29 },
    { ...door, area: "Store entrance", x: 76, y: 68 },
    { ...gateway, area: "Reception", x: 45, y: 53 },
    { slug: "environmental-sensor", name: "Room sensor", area: "Lounge", x: 24, y: 31,
      summary: "Staff could review room conditions alongside the time of the last reading and see when a sensor stops reporting.",
      connection: "Local wireless link", power: "Battery" },
  ],
};

export default function Cutaway({ industry }: { industry: keyof typeof plans }) {
  const [selected, select] = useState(0);
  const devices = plans[industry];
  const device = devices[selected];
  const hub = devices.find(item => item.slug === gateway.slug)!;
  const home = industry === "smart-home";
  const path = `M${device.x} ${device.y} L${hub.x} ${hub.y}`;
  return (
    <section className="cutaway">
      <Container className="py-10 lg:py-16">
        <header className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <h1 className="story-title">{home ? "Smart home devices on your local network" : "Care homes"}</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted">{home
              ? "Explore heating, smart AC, electricity monitoring, lighting and door sensors. Select a device to see its proposed connection."
              : "A carer could tap their RFID staff badge at the cabinet and review the access log at handover."}</p>
          </div>
          <ButtonLink to={`/configure?industry=${industry}`}>Build your system <Icon name="arrow" size={17} /></ButtonLink>
        </header>
        <div className="plan-layout">
          <div className="relative">
            <Visual name={home ? "apartment" : "residence"} className="w-full rounded-2xl" sizes="(min-width: 1024px) 780px, 100vw" priority />
            {device !== hub && (
              <svg className="plan-line" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d={path} stroke="white" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                <path key={device.slug} d={path} stroke="#6037dd" strokeWidth="2.5" strokeDasharray="7 5" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            {devices.map((entry, index) => (
              <button key={entry.slug} className="plan-spot" aria-pressed={selected === index}
                aria-label={`Inspect ${entry.name} in ${entry.area}`} title={entry.name}
                style={{ left: entry.x + "%", top: entry.y + "%" }} onClick={() => select(index)}>
                <Icon name={entry === hub ? "network" : "plus"} size={18} />
              </button>
            ))}
          </div>
          <div>
            <div className="choice-row" role="group" aria-label="Devices in the layout">
              {devices.map((entry, index) => (
                <button key={entry.slug} aria-pressed={selected === index} onClick={() => select(index)}>{entry.name}</button>
              ))}
            </div>
            <div aria-live="polite">
              <div key={device.slug} className="enter">
                <div className="mt-6 flex items-center gap-4">
                  <Visual name={device.slug} className="w-24 rounded-lg" sizes="96px" />
                  <div><p className="text-sm text-muted">{device.area}</p>
                    <h2 className="text-2xl font-semibold">{device.name}</h2></div>
                </div>
                <p className="mt-5 leading-7 text-muted">{device.summary}</p>
                <dl className="spec-list">
                  <div><dt>Connection</dt><dd>{device.connection}</dd></div>
                  <div><dt>Power</dt><dd>{device.power}</dd></div>
                  <div><dt>Status</dt><dd>Proposed hardware awaiting testing</dd></div>
                </dl>
                <Link className="story-link" to={device === hub ? "/products/gateway" : `/shop/product/${device.slug}`}>
                  {device.slug === "medical-cabinet" ? "Explore the cabinet" : device.slug === "smart-ac" ? "Explore smart AC" : "Explore the " + device.name.toLowerCase()} <Icon name="arrow" size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
