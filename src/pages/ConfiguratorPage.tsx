import { Link, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Container from "../components/Container";
import Icon from "../components/Icon";
import Visual from "../components/Visual";
import type { Asset } from "../data/media";
import { fixtureProducts, homeControls, solutions, type Solution } from "../data/site";

const presets: Partial<Record<Asset, Asset[]>> = {
  "smart-home": [...homeControls.map(item => item.slug), "smart-bulb", "smart-socket", "door-sensor"],
  "care-homes": ["medical-cabinet", "rfid-reader", "door-sensor", "environmental-sensor"],
  "smart-school": ["rfid-reader", "door-sensor"],
  "smart-workplace": ["rfid-reader", "door-sensor"],
  "smart-farm": ["gps-collar", "environmental-sensor"],
  "smart-city": ["environmental-sensor"],
  "trailer-telematics": ["asset-tracker", "door-sensor"],
  logistics: ["asset-tracker", "rfid-reader"],
  healthcare: ["medical-cabinet", "environmental-sensor"],
  industrial: ["environmental-sensor"],
  commercial: ["electricity-monitor", "poe-camera", "environmental-sensor", "door-sensor"],
  security: ["poe-camera", "alarm-system", "door-sensor", "rfid-reader"],
};

export default function ConfiguratorPage() {
  const [params, setParams] = useSearchParams();
  const solution = solutions.find(item => item.slug === params.get("industry"));
  const device = fixtureProducts.find(item => item.slug === params.get("device"));
  return (
    <Container className="py-12 lg:py-16">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h1 className="story-title">Build your system</h1>
        <label className="flex flex-wrap items-center gap-3 font-medium">
          Industry
          <select value={solution?.slug ?? ""} className="plan-select"
            onChange={event => setParams(event.target.value ? { industry: event.target.value } : {})}>
            <option value="">Choose a setting</option>
            {solutions.map(item => <option key={item.slug} value={item.slug}>{item.shortTitle}</option>)}
          </select>
        </label>
      </div>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">Select devices for a site survey. Changing the industry starts a new selection. All equipment is proposed and needs compatibility checks.</p>
      <Plan key={params.toString()} solution={solution} device={device?.slug} />
    </Container>
  );
}

function Plan({ solution, device }: { solution?: Solution; device?: Asset }) {
  const initial = solution ? presets[solution.slug] ?? [] : ["poe-camera"] as Asset[];
  const [selected, setSelected] = useState<Asset[]>(() =>
    [...new Set<Asset>(["universal-gateway", ...(device ? [device] : initial)])]);
  const [camera, setCamera] = useState("PoE CCTV camera");
  const [storage, setStorage] = useState("Local storage");
  const hasCamera = selected.includes("poe-camera");
  const products = fixtureProducts.filter(product => selected.includes(product.slug));
  const list = products.map(item => item.slug === "poe-camera" ? camera : item.name);
  if (selected.includes("universal-gateway")) list.push("3T mobile app included");
  if (storage === "Local storage") list.push(storage);
  const subject = (solution?.shortTitle ?? "Device") + " survey enquiry";
  const message = `Please review this proposed system for a site survey.\n\n${list.join("\n")}\n\nSite details:\n`;

  return (
    <div className="config-layout">
      <div>
        <fieldset>
          <legend className="mb-5 text-2xl font-semibold">Choose equipment</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {fixtureProducts.map(item => (
              <label key={item.slug} className="device-choice">
                <Visual name={item.slug} className="w-20 rounded-md" sizes="80px" />
                <span>{item.slug === "poe-camera" ? "CCTV camera" : item.name}</span>
                <input type="checkbox" aria-label={item.slug === "poe-camera" ? "CCTV camera" : item.name} className="ml-auto size-5 shrink-0 accent-brand-600"
                  checked={selected.includes(item.slug)}
                  onChange={() => setSelected(previous => previous.includes(item.slug)
                    ? previous.filter(value => value !== item.slug) : [...previous, item.slug])} />
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 flex flex-wrap gap-6">
          {hasCamera && (
            <label className="grid gap-2 font-medium">Camera connection
              <select className="plan-select" value={camera} onChange={event => setCamera(event.target.value)}>
                <option>PoE CCTV camera</option><option>Wireless CCTV camera</option>
              </select>
            </label>
          )}
          <label className="grid gap-2 font-medium">Storage
            <select className="plan-select" value={storage} onChange={event => setStorage(event.target.value)}>
              <option>Local storage</option><option>No storage selected</option>
            </select>
          </label>
        </div>
      </div>
      <aside className="plan-summary">
        <Visual name={solution?.slug ?? "smart-devices"} className="h-40 w-full object-cover object-[50%_30%]" priority />
        <div className="p-6 lg:p-8">
          <h2 className="text-2xl font-semibold">{solution ? solution.shortTitle + " plan" : "Your survey plan"}</h2>
          <div aria-live="polite">
            <ul className="my-5 grid gap-3">
              {list.map(name => <li className="enter flex items-center gap-3" key={name}><Icon name="check" className="text-brand-600" size={17} />{name}</li>)}
            </ul>
            {!selected.includes("universal-gateway") && <p className="mb-4 text-sm">No gateway selected. Local device management would require a suitable hub.</p>}
            <p className="border-t border-line pt-4 text-sm leading-6 text-muted">{solution?.constraints[0] ?? "Power, ports and network coverage need review."}</p>
          </div>
          {products.length ? (
            <a className="action mt-6 bg-brand-600 text-white hover:bg-brand-700" href={`mailto:support@3ttechgroup.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}>
              Draft survey email <Icon name="diagonal" size={16} />
            </a>
          ) : <p className="mt-5">Choose a device to draft an enquiry.</p>}
          {solution && <Link className="story-link mt-5 flex text-sm" to={`/solutions/${solution.slug}`}>Back to {solution.shortTitle.toLowerCase()}</Link>}
        </div>
      </aside>
    </div>
  );
}
