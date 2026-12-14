import Container from "../components/Container";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

export default function GatewayPage() {
  return (
    <>
      <PageHero
        eyebrow="Universal gateway"
        title="A modular edge platform under development"
        description="The gateway is the proposed shared edge platform for local device identity, policy and monitoring. This page presents a development concept only."
        status="In development"
      >
        <a
          href="mailto:support@3ttechgroup.com?subject=Gateway%20technical%20review"
          className="inline-flex rounded-md bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
        >
          Request a technical review
        </a>
      </PageHero>

      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Concept visual"
              title="Gateway architecture"
              description="The following visual is an original concept diagram, not a photograph or commercial product representation."
            />
            <p className="mt-6 text-sm leading-6 text-muted">
              Product model, revision, dimensions, interfaces and power details
              are intentionally omitted until approved evidence exists.
            </p>
          </div>
          <div className="border border-line bg-warm p-6">
            <div className="grid gap-4">
              {["Local devices", "Gateway boundary", "Optional cloud"].map(
                (label, index) => (
                  <div
                    key={label}
                    className={`border bg-white p-5 ${
                      index === 1 ? "border-brand-500" : "border-line"
                    }`}
                  >
                    <p className="font-semibold">{label}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {index === 0
                        ? "Verified devices and local capabilities."
                        : index === 1
                          ? "Local registry, policy and scoped commands."
                          : "Approved management and telemetry only."}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Development status"
            title="No product claims without evidence"
            description="The gateway page does not present a commercial availability date, price, stock level or qualification result."
          />
          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
            {[
              ["Specification", "Pending approved hardware and interface evidence."],
              ["Compatibility", "Not yet qualified; exact model and firmware checks required."],
              ["Commercial status", "Not available for purchase."],
            ].map(([title, description]) => (
              <article key={title} className="bg-white p-7">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-muted">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
