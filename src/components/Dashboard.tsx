import { useState } from "react";
import { Link } from "react-router-dom";
import ButtonLink from "./ButtonLink";
import Container from "./Container";
import Visual from "./Visual";
import Icon, { type SymbolName } from "./Icon";

type Event = [string, SymbolName, string, string];
type Example = {
  name: string;
  title: string;
  intro: string;
  events: Event[];
  activity: number[];
};

const samples: Record<string, Example> = {
  "smart-home": {
    name: "Smart home", title: "An evening at home",
    intro: "Review the heating schedule, electricity readings and lighting changes together. The time beside each event shows when the device last reported.",
    events: [
      ["21:30", "socket", "Study socket", "Switched off"],
      ["21:00", "network", "Electricity", "0.4 kW"],
      ["20:30", "home", "Thermostat", "19 °C"],
      ["20:15", "bulb", "Living room lamp", "Dimmed to 40%"],
      ["18:42", "door", "Front door", "Opened"],
      ["17:00", "home", "Study AC", "Cooling off"],
      ["16:35", "network", "Local gateway", "Schedule saved"],
    ],
    activity: [2, 1, 1, 3, 2, 6, 10, 7, 12, 4, 8, 2],
  },
  "care-homes": {
    name: "Care homes", title: "A shift handover",
    intro: "Follow a staff badge request through to the last door event. The team could use the timestamps to spot gaps in the cabinet log.",
    events: [
      ["19:56", "care", "Medical cabinet", "Door closed"],
      ["19:52", "care", "Medical cabinet", "Door opened"],
      ["19:51", "shield", "RFID staff card", "Access approved"],
      ["19:49", "door", "Store room", "Door opened"],
      ["19:30", "network", "Local gateway", "Log saved"],
    ],
    activity: [4, 2, 6, 2, 4, 3, 1, 8, 10, 5, 7, 12],
  },
};

export default function Dashboard({ industry, standalone = false }: {
  industry?: "care-homes" | "smart-home"; standalone?: boolean;
}) {
  const [selected, select] = useState("smart-home");
  const [expanded, expand] = useState(false);
  const key = industry ?? selected;
  const sample = samples[key];
  const Heading = standalone ? "h1" : "h2";
  const start = key === "smart-home" ? 10 : 8;
  return (
    <section className="dashboard-section" aria-label="Software preview">
      <Container className="dashboard-layout">
        <div>
          <Heading className={standalone ? "story-title" : "section-title"}>
            {standalone ? "Your site at a glance." : key === "smart-home" ? "What changed this evening?" : "A clearer shift handover."}
          </Heading>
          {!industry && (
            <div className="choice-row" role="group" aria-label="Dashboard examples">
              {Object.entries(samples).map(([id, item]) => (
                <button key={id} aria-pressed={key === id} onClick={() => { select(id); expand(false); }}>
                  {item.name}
                </button>
              ))}
            </div>
          )}
          {industry === "care-homes" && (
            <Visual name="care-homes" className="mt-6 aspect-[2/1] w-full rounded-2xl object-cover object-[50%_32%]" />
          )}
          <p className="intro">{sample.intro}</p>
          <p className="my-6 text-sm leading-6 text-muted">Interactive software concept with sample data. No live devices are connected.</p>
          <ButtonLink to={`/configure?industry=${key}`}>Build your system <Icon name="arrow" size={17} /></ButtonLink>
          {!industry && (
            <Link className="story-link mt-5 flex" to={`/solutions/${key}`}>Explore the layout <Icon name="diagonal" size={16} /></Link>
          )}
        </div>
        <div className="console" aria-live="polite">
          <div className="console-bar">
            <Icon name="network" size={19} /> Local gateway
            <span className="ml-auto text-xs font-medium text-white/75">Sample data</span>
          </div>
          <div className="console-body enter" key={key}>
            <h3 className="text-xl font-semibold">{sample.title}</h3>
            <figure className="mt-4">
              <figcaption className="text-xs text-muted">Device events per hour</figcaption>
              <div className="activity-bars">
                {sample.activity.map((value, index) => (
                  <div key={index} data-count={value} style={{ height: value / 12 * 100 + "%" }} title={`${start + index}:00 · ${value} events`}>
                    <span className="sr-only">{start + index}:00 · {value} events</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-xs tabular-nums text-muted" aria-hidden="true">
                {[0, 3, 6, 9, 12].map(offset => <span key={offset}>{String(start + offset).padStart(2, "0")}:00</span>)}
              </div>
            </figure>
            <h4 className="mb-2 mt-6 text-sm font-semibold">Recent activity</h4>
            <ul className="list-enter">
              {sample.events.slice(0, expanded ? sample.events.length : 3).map(([time, icon, name, event]) => (
                <li className="event-row" key={time}>
                  <Icon name={icon} size={17} />
                  <span className="font-medium">{name}</span>
                  <span className="text-muted">{event}</span>
                  <time className="tabular-nums text-muted">{time}</time>
                </li>
              ))}
            </ul>
            <button className="story-link mt-3 text-sm" aria-expanded={expanded} onClick={() => expand(!expanded)}>
              {expanded ? "Show fewer events" : "Show earlier events"} <Icon name="chevron" className={expanded ? "rotate-180" : ""} size={15} />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
