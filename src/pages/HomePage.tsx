import { Link } from "react-router-dom";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import StatusBadge from "../components/StatusBadge";

const solutions = [
  {
    title: "Smart home",
    description:
      "A local-first residential workflow for cameras, sensors and alarms.",
    to: "/solutions/smart-home",
    status: "Residential pilot planned",
  },
  {
    title: "Smart school",
    description:
      "Access, attendance and environmental monitoring with safeguarding constraints.",
    to: "/solutions/smart-home",
    status: "Enquiry-led",
  },
  {
    title: "Commercial",
    description:
      "Multi-site security, access, energy and environmental monitoring.",
    to: "/solutions/smart-home",
    status: "Enquiry-led",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <StatusBadge label="Platform in development" />
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.05] sm:text-7xl">
              One gateway. A connected world.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-muted">
              A modular platform designed to connect, monitor and manage
              compatible devices across homes, businesses and infrastructure.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/solutions/smart-home"
                className="inline-flex items-center justify-center rounded-md bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
              >
                Explore smart home
              </Link>
              <Link
                to="/products/gateway"
                className="inline-flex items-center justify-center rounded-md border border-line bg-white px-5 py-3 font-semibold text-ink hover:bg-warm"
              >
                View gateway development
              </Link>
            </div>
          </div>

          <div className="border border-line bg-warm p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
              Universal gateway concept
            </p>
            <div className="mt-8 grid gap-4">
              {["Local devices", "Gateway", "Optional cloud"].map(
                (label, index) => (
                  <div
                    key={label}
                    className={`border border-line bg-white p-4 ${
                      index === 1 ? "border-brand-500" : ""
                    }`}
                  >
                    <p className="font-semibold">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {index === 0
                        ? "Sensors, cameras and control devices."
                        : index === 1
                          ? "Local registry, policy and device identity."
                          : "Remote management only when explicitly approved."}
                    </p>
                  </div>
                ),
              )}
            </div>
            <p className="mt-5 text-xs leading-5 text-muted">
              Concept diagram. Hardware and cloud capabilities remain subject
              to qualification.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Solutions"
            title="One platform, shaped around the job"
            description="The gateway is the shared edge platform. Industry workflows and hardware requirements remain separate, and no single configuration is assumed to suit every deployment."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.title}
                to={solution.to}
                className="bg-white p-6 hover:bg-brand-50 sm:p-8"
              >
                <StatusBadge label={solution.status} tone="neutral" />
                <h3 className="mt-6 text-2xl font-semibold">
                  {solution.title}
                </h3>
                <p className="mt-4 leading-7 text-muted">
                  {solution.description}
                </p>
                <span className="mt-6 inline-block font-semibold text-brand-700">
                  View proposed workflow →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2 lg:items-start">
          <SectionHeading
            eyebrow="Local-first technology"
            title="Local operation remains the authority"
            description="The proposed platform keeps local ownership, commands and policy at the gateway. Cloud services are optional and must not weaken local operation."
          />
          <div className="border-l-2 border-brand-500 pl-6">
            <h3 className="text-xl font-semibold">What this means</h3>
            <ul className="mt-5 space-y-4 text-muted">
              <li>Local device registry and identity remain independent.</li>
              <li>Network medium, power and application protocols are separate concerns.</li>
              <li>Remote commands and updates require explicit approval and gates.</li>
              <li>Offline UI must distinguish cached, stale and unavailable data.</li>
            </ul>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="3TTechGroup services"
            title="Existing engineering capability remains available"
            description="The connected-infrastructure platform builds on 3TTechGroup's established software, product and network engineering work."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["Software engineering", "Custom applications, cloud and mobile delivery."],
              ["Product management", "Discovery, planning and delivery support."],
              ["Network engineering", "Secure, reliable and optimised infrastructure."],
            ].map(([title, description]) => (
              <article key={title}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
