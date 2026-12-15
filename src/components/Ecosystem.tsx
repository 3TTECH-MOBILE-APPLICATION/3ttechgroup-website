import { useState } from "react";
import { Link } from "react-router-dom";
import { connectedDevices } from "../data/site";
import Container from "./Container";
import Icon from "./Icon";
import Reveal from "./Reveal";
import Visual from "./Visual";

const [camera, room, tracker, door] = [
  {
    slug: "poe-camera", title: "PoE camera", category: "Video",
    purpose: "Monitor an entrance. The gateway could collect camera events over the local network, subject to recording permissions.",
    connection: "Ethernet via a network switch", power: "PoE switch or injector",
    to: "/shop/product/poe-camera",
  },
  {
    slug: "environmental-sensor", title: "Room sensor", category: "Environment",
    purpose: "Track changes in room temperature and humidity. The gateway could flag stale readings when updates stop.",
    connection: "Local wireless adapter, protocol pending", power: "Battery, life to be tested",
    to: "/shop/product/environmental-sensor",
  },
  {
    slug: "asset-tracker", title: "Asset tracker", category: "Telematics",
    purpose: "Report trailer movement and location. An approved remote service could forward updates to the site gateway when coverage returns.",
    connection: "LTE Cat M1 or Narrowband IoT via a remote service", power: "Battery, reporting interval dependent",
    to: "/solutions/trailer-telematics",
  },
  {
    slug: "door-sensor", title: "Door contact", category: "Access",
    purpose: "Detect opening and closing. A local event log could help residents review when a door changed state.",
    connection: "Local wireless adapter, protocol pending", power: "Battery, life to be tested",
    to: "/shop/product/door-sensor",
  },
] as const;

const [bulb, socket, cabinet] = connectedDevices.map(entry => ({
  ...entry,
  title: entry.shortName,
  purpose: entry.summary,
  to: `/shop/product/${entry.slug}`,
}));

const networks = {
  Overview: [camera, room, tracker],
  "Smart home": [bulb, socket, door],
  "Care homes": [cabinet, room, door],
};
type Network = keyof typeof networks;

export default function Ecosystem() {
  const groups: Network[] = ["Overview", "Smart home", "Care homes"];
  const [network, setNetwork] = useState(groups[0]);
  const [selected, select] = useState(0);
  const choices = networks[network];
  const device = choices[selected];
  return (
    <section className="ecosystem" aria-label="Device connections">
      <Container className="grid items-center gap-y-6 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-x-20 lg:gap-y-0 lg:py-16">
        <div className="lg:col-start-2 lg:self-end">
          <h2 className="section-title">How devices connect</h2>
          <div role="group" aria-label="Device examples" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-b border-line">
              {groups.map(group => (
                <button key={group} aria-pressed={group === network}
                  className="border-b-2 border-transparent pb-2 text-sm font-semibold text-muted hover:text-ink aria-pressed:border-brand-600 aria-pressed:text-brand-700"
                  onClick={() => { setNetwork(group); select(0); }}>
                  {group}
                </button>
              ))}
          </div>
          <p className="mt-4 text-muted">Choose a device to explore its proposed connection.</p>
        </div>
        <Reveal className="network lg:col-start-1 lg:row-start-1 lg:row-span-2">
          <div className="text-center">
            <Visual name="universal-gateway" className="mx-auto w-[45%]" sizes="280px" />
            <p className="font-semibold">Local gateway</p>
            <p className="text-xs text-muted">Concept network</p>
          </div>
          <svg viewBox="0 0 600 88" className="w-full" aria-hidden="true">
            <path fill="none" strokeWidth="2" d="M100 86V62Q100 44 118 44H482Q500 44 500 62V86M300 86V2" />
            <path key={device.slug} fill="none" strokeWidth="2.5" className="flow" d={[
              "M100 86V62Q100 44 118 44H282Q300 44 300 26V2",
              "M300 86V2",
              "M500 86V62Q500 44 482 44H318Q300 44 300 26V2",
            ][selected]} />
          </svg>
          <div className="grid grid-cols-3">
            {choices.map((entry, i) => (
              <button key={entry.slug} aria-pressed={selected === i} onClick={() => select(i)} aria-label={entry.title}>
                <Visual name={entry.slug} sizes="160px" />
                {entry.title}
              </button>
            ))}
          </div>
          {(network === "Smart home" || network === "Care homes") && (
            <p className="mt-4 text-center text-xs text-muted">{network === "Care homes" ? "Illustrations show proposed hardware." : "Photographs show examples of existing hardware."}</p>
          )}
        </Reveal>
        <div aria-live="polite" className="lg:col-start-2 lg:self-start">
          <div className="enter" key={device.slug}>
            <h3 className="mb-2 text-xl font-semibold lg:mt-6">{"name" in device ? device.name : device.title} · {device.category}</h3>
            <p className="leading-7 text-muted">{device.purpose}</p>
            <Reveal as="dl" className="my-5 divide-y divide-line border-y border-line text-sm">
              {[["Connection", device.connection], ["Power", device.power], ["Qualification", "Proposed · Hardware unqualified"]].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] py-3">
                  <dt className="font-semibold">{label}</dt><dd className="text-muted">{value}</dd>
                </div>
              ))}
            </Reveal>
            <Link to={device.to} className="inline-flex items-center gap-2 font-semibold text-brand-700">
              {device.to.startsWith("/solutions") ? "Explore trailer telematics" : "View product concept"} <Icon name="arrow" size={18} />
            </Link>
          </div>
          <Link className="story-link mt-5 text-sm" to="/products/software">Try the dashboard preview <Icon name="arrow" size={16} /></Link>
        </div>
      </Container>
    </section>
  );
}
