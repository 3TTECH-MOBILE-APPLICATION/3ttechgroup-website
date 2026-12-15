import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { solutions, type Solution } from "../data/site";
import Container from "./Container";
import Icon from "./Icon";
import Visual from "./Visual";
import "./mobile-apps.css";

const featured = [
  ["smart-home", "Home"], ["smart-school", "School"], ["smart-workplace", "Workplace"],
  ["care-homes", "Care"], ["smart-farm", "Farm"],
];
const otherServices = solutions.filter(item => !featured.some(([slug]) => item.slug === slug));

// Illustrative gateway readings only. Peripheral devices may use other connection methods.
const samples: Record<string, { devices: string[]; offline?: string; signal: number }> = {
  "smart-home": { devices: ["Smart thermostat", "Smart AC", "Electricity monitor", "Study socket", "Living room lamp", "Front door"], signal: 94 },
  "smart-school": { devices: ["Entrance reader", "Door contact", "Classroom tablet"], signal: 89 },
  "smart-workplace": { devices: ["RFID reader", "Time clock", "Door contact", "Office sensor"], signal: 96 },
  "care-homes": { devices: ["Medical cabinet", "Staff reader", "Room sensor", "Door contact"], signal: 91 },
  "smart-farm": { devices: ["GPS collar", "Field sensor", "Water monitor"], signal: 78 },
  "smart-city": { devices: ["Air quality sensor", "Street sensor", "Traffic counter"], offline: "Street sensor", signal: 72 },
  logistics: { devices: ["Driver reader", "Fleet tracker", "Loading bay"], signal: 92 },
  "trailer-telematics": { devices: ["Trailer tracker", "Door contact"], signal: 86 },
  healthcare: { devices: ["Room sensor", "Staff tablet", "Medical cabinet"], offline: "Room sensor", signal: 84 },
  industrial: { devices: ["Line monitor", "Energy meter", "Plant sensor"], offline: "Line monitor", signal: 83 },
  commercial: { devices: ["Meeting room", "Power meter", "Door contact"], signal: 97 },
  security: { devices: ["CCTV camera", "Intruder alarm", "Door contact", "Card reader"], signal: 90 },
};

const views = [
  ["Overview", "grid"], ["Devices", "network"], ["Activity", "clock"],
] as const;

function StoreBadges() {
  return (
    <div className="store-badges" role="group" aria-label="Mobile app download previews">
      {([["apple", "App Store"], ["googleplay", "Google Play"]] as const).map(([logo, store]) => (
        <button key={store} disabled>
          <img alt="" src={`/media/${logo}.svg`} width="25" height="25" />
          <span>{store}</span>
        </button>
      ))}
    </div>
  );
}

function PhonePreview({ solution }: { solution: Solution }) {
  const [view, setView] = useState<typeof views[number][0]>("Overview");
  const { devices, signal, offline } = samples[solution.slug];
  const events = [...solution.workflow].reverse();
  const online = devices.length - (offline ? 1 : 0);
  return (
    <div className="phone-stage">
      <div className="app-phone" role="group" aria-label="Interactive phone preview">
        <div className="phone-display">
          <div className="phone-status" aria-hidden="true">
            <span>{events[0].time}</span>
            <span className="phone-camera" />
            <span className="phone-radios">
              <svg width="15" height="12" viewBox="0 0 15 12" fill="currentColor">
                <path d="M0 8h2v4H0zm4-2h2v6H4zm4-3h2v9H8zm4-3h2v12h-2z" />
              </svg>
              <Icon name="wifi" size={15} />
              <span className="phone-battery" />
            </span>
          </div>
          <div className="phone-heading">
            <img src="/logo_small.png" alt="3T" width="19" height="22" />
            <h3>{solution.shortTitle}</h3>
          </div>
          <div className="phone-body" aria-live="polite">
            <div key={solution.slug + view} className="enter">
              <div className="phone-hero">
                <Visual name={solution.slug === "care-homes" ? "care-login" : solution.slug} sizes="270px" />
                <span><i />Gateway online</span>
              </div>
              {view === "Overview" && (
                <div className="phone-metrics">
                  <div>
                    <span><Icon name="wifi" size={16} /> WiFi signal</span>
                    <strong>{signal}%</strong>
                    <div className="signal-meter"><i style={{ width: signal + "%" }} /></div>
                  </div>
                  <div>
                    <span><Icon name="network" size={16} /> Devices</span>
                    <strong>{online} <small>of {devices.length} online</small></strong>
                    <div className="signal-meter"><i style={{ width: online / devices.length * 100 + "%" }} /></div>
                  </div>
                </div>
              )}
              {view === "Devices" ? (
                <>
                  <h4>Device status</h4>
                  <ul className="phone-list">
                    {devices.map(name => (
                      <li key={name}>
                        <span>{name}</span>
                        <span className={name === offline ? "device-offline" : "device-online"}>{name === offline ? "Offline" : "Online"}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="phone-note">
                    {offline ? `${offline} is offline. Its last reading may be out of date.` : "All devices are connected to the gateway."}
                  </p>
                </>
              ) : (
                <>
                  <h4>{view === "Activity" ? "Activity log" : "Recent activity"}</h4>
                  <ul className="phone-list">
                    {events.map(entry => (
                      <li key={entry.time}>
                        <Icon name="clock" size={15} />
                        <span>{entry.title}</span>
                        <time>{entry.time}</time>
                      </li>
                    ))}
                  </ul>
                  {view === "Activity" && <p className="phone-note">{events[0].detail}</p>}
                </>
              )}
            </div>
          </div>
          <div className="phone-tabs" role="group" aria-label="Preview screens">
            {views.map(([name, icon]) => (
              <button key={name} aria-pressed={view === name} onClick={() => setView(name)}>
                <Icon name={icon} size={19} />{name}
              </button>
            ))}
          </div>
          <div className="phone-home" />
        </div>
      </div>
      <p className="preview-note">Interactive preview · Sample data</p>
    </div>
  );
}

export default function MobileApps() {
  const [params] = useSearchParams();
  const [selected, select] = useState(params.get("example") ?? "smart-home");
  const solution = solutions.find(item => item.slug === selected) ?? solutions[0];
  const more = otherServices.some(item => item.slug === solution.slug);
  return (
    <section id="mobile-apps" tabIndex={-1} className="mobile-apps" aria-label="Gateway mobile app">
      <Container className="app-layout">
        <div className="app-intro">
          <h2>WiFi monitoring for every service.</h2>
          <p>The 3T mobile app comes with your gateway. Check WiFi signal strength, see which devices are online and review recent activity from your phone.</p>
        </div>
        <div className="app-picker">
          <div className="choice-row" role="group" aria-label="Mobile app examples">
            {featured.map(([slug, name]) => (
              <button key={slug} aria-pressed={solution.slug === slug} onClick={() => select(slug)}>{name}</button>
            ))}
            <label className="app-more" data-selected={more}>
              More <Icon name="chevron" size={14} />
              <select aria-label="More services" value={more ? solution.slug : ""} onChange={event => select(event.target.value)}>
                <option disabled value="">More services</option>
                {otherServices.map(entry => <option value={entry.slug} key={entry.slug}>{entry.shortTitle}</option>)}
              </select>
            </label>
          </div>
          <Link className="story-link" to={`/solutions/${solution.slug}`}>Explore {solution.shortTitle.toLowerCase()} solutions <Icon name="arrow" size={16} /></Link>
        </div>
        <PhonePreview solution={solution} />
        <div className="app-stores">
          <StoreBadges />
          <p>We also build custom iOS and Android apps. <a href="mailto:support@3ttechgroup.com?subject=Custom%20mobile%20app%20enquiry">Discuss your project</a></p>
        </div>
      </Container>
    </section>
  );
}
