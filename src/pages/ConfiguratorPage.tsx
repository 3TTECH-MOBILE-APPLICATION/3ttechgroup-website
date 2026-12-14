import { useState } from "react";
import Container from "../components/Container";
import PageHero from "../components/PageHero";

const options = {
  gateway: ["Gateway fixture", "No gateway selected"],
  camera: ["PoE camera fixture", "Wi-Fi camera fixture", "No camera"],
  storage: ["Local storage fixture", "No storage selected"],
};

export default function ConfiguratorPage() {
  const [gateway, setGateway] = useState(options.gateway[0]);
  const [camera, setCamera] = useState(options.camera[0]);
  const [storage, setStorage] = useState(options.storage[0]);

  return (
    <>
      <PageHero
        title="Build your system"
        description="A development configurator for surveying power, ports, storage and network assumptions. It does not validate a real deployment."
        status="Development fixture"
      />
      <section>
        <Container className="grid gap-12 py-section-y sm:py-section-y-lg lg:grid-cols-2">
          <div className="grid gap-6">
            {[
              ["Gateway", gateway, setGateway, options.gateway],
              ["Camera", camera, setCamera, options.camera],
              ["Storage", storage, setStorage, options.storage],
            ].map(([label, value, setter, choices]) => (
              <label key={label as string} className="block">
                <span className="text-sm font-semibold">{label as string}</span>
                <select
                  value={value as string}
                  onChange={(event) =>
                    (setter as (value: string) => void)(event.target.value)
                  }
                  className="mt-2 w-full border border-line bg-white px-4 py-3"
                >
                  {(choices as string[]).map((choice) => (
                    <option key={choice}>{choice}</option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="border border-line bg-warm p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              Fixture summary
            </p>
            <h2 className="mt-5 text-3xl font-semibold">
              Survey required
            </h2>
            <ul className="mt-6 space-y-3 text-muted">
              <li>{gateway}</li>
              <li>{camera}</li>
              <li>{storage}</li>
            </ul>
            <p className="mt-7 leading-7 text-muted">
              Power budget, ports, storage, network coverage and required
              accessories remain unverified.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
