import PageHero from "../components/PageHero";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";

export default function SmartHomePage() {
  return (
    <>
      <PageHero
        eyebrow="Smart home"
        title="A practical, local-first residential workflow"
        description="A proposed residential pilot that brings cameras, sensors and alarms into one managed workflow without claiming that every device or configuration is qualified."
        status="Residential pilot planned"
      >
        <a
          href="mailto:support@3ttechgroup.com?subject=Smart%20home%20pilot%20enquiry"
          className="inline-flex rounded-md bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
        >
          Request a pilot discussion
        </a>
      </PageHero>

      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Workflow"
            title="Discover, connect, monitor and manage"
            description="The proposed workflow begins with a survey and explicit device compatibility review. It is not a promise that every model, revision or firmware will work."
          />
          <ol className="space-y-6">
            {[
              ["Survey", "Assess coverage, power, network and the customer's intended workflow."],
              ["Compatibility review", "Check exact model, revision and firmware evidence."],
              ["Local onboarding", "Use verified identities and scoped policy."],
              ["Monitor", "Show clear local, cached, stale and unavailable states."],
            ].map(([title, description], index) => (
              <li key={title} className="flex gap-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand-700">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-2 leading-7 text-muted">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Hardware and constraints"
            title="Qualified evidence comes before availability"
            description="Device categories are proposed only. Each configuration requires separate evidence for power, network coverage, protocol support and environmental suitability."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            {[
              ["Potential device categories", "PoE or Wi-Fi cameras, door sensors, sockets and independent alarm hardware."],
              ["Local operation", "Local events and management remain the design objective."],
              ["Coverage and power", "Wi-Fi, PoE, battery and solar assumptions require evidence."],
              ["Privacy and consent", "Recording, alerts and data retention require explicit policy."],
            ].map(([title, description]) => (
              <article key={title} className="bg-white p-7">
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
