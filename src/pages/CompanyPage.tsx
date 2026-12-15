import MobileApps from "../components/MobileApps";
import { Link, useLocation } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import Visual from "../components/Visual";
import Reveal from "../components/Reveal";

const services = [
  {
    icon: "code", photo: "software-work",
    title: "Software engineering",
    summary: "We build custom software for businesses of all sizes, from mobile and desktop apps to enterprise systems.",
    story: "A shift supervisor needs to catch missing clock entries. We build a mobile view that brings exceptions to the top of the daily register.",
    capabilities: ["Full stack web development", "Cloud infrastructure and DevOps", "Mobile and desktop applications", "Blockchain development"],
  },
  {
    icon: "layers", photo: "project-work",
    title: "Product and project management",
    summary: "We work with your team to decide what to build, set priorities and plan releases using Agile and Scrum.",
    story: "Before a school pilot, we walk the arrival route with staff, agree what the register needs and test the first version with a small group.",
    capabilities: ["Project planning and delivery", "Product design and development", "Data analysis", "Content writing"],
  },
  {
    icon: "network", photo: "network-work",
    title: "Network engineering",
    summary: "We design and support the networks your applications depend on, with a focus on security, reliability and performance.",
    story: "A collar stops reporting near a field boundary. We survey the signal, plan gateway positions and test coverage along the route.",
    capabilities: ["Network and systems design", "Performance optimisation", "Network security", "Technical support"],
  },
] as const;

export default function CompanyPage({ showServices = false }: { showServices?: boolean }) {
  const { search } = useLocation();
  return (
    <>
      <PageHero
        title={showServices ? "Engineering services" : "About 3T Tech Group"}
        image={showServices ? "engineering" : "developers"}
        description={showServices
          ? "Bring us a product idea, an application that needs to grow or a network that needs attention. We can plan the work with you and support your team through delivery."
          : "We’re a team of developers, data analysts, engineers and IT specialists. We work directly with businesses to design software, deliver digital products and support the networks they run on."}
      >
        <ButtonLink to="/contact">Discuss a project <Icon name="arrow" size={18} /></ButtonLink>
        <Link to="/services#mobile-apps" className="action border border-line hover:border-ink">Gateway mobile app <Icon name="arrow" size={17} /></Link>
      </PageHero>
      {showServices && <MobileApps key={search} />}
      <section className="border-b border-line bg-warm">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="section-title">{showServices ? "Our capabilities" : "What we do"}</h2>
            {!showServices && (
              <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">
                Explore our services <Icon name="arrow" size={18} />
              </Link>
            )}
          </div>
          <Reveal stagger className="mt-9 grid gap-9 lg:grid-cols-3 lg:gap-12">
            {services.map(service => (
              <article key={service.title} className="border-t border-line pt-6">
                {showServices ? (
                  <Visual name={service.photo} sizes="(min-width: 1024px) 390px, 90vw" className="w-full rounded-xl" />
                ) : <Icon name={service.icon} size={30} className="text-brand-600" />}
                <h3 className="mb-3 mt-5 text-2xl font-semibold">{service.title}</h3>
                <p className="leading-7 text-muted">{showServices ? service.story : service.summary}</p>
                {showServices && (
                  <Reveal as="ul" className="mt-6 divide-y divide-line border-y border-line text-sm font-medium">
                    {service.capabilities.map(item => <li className="py-3" key={item}>{item}</li>)}
                  </Reveal>
                )}
              </article>
            ))}
          </Reveal>
        </Container>
      </section>
      <section className="bg-white">
        <Container className="flex flex-wrap items-center justify-between gap-6 py-12 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="section-title">Talk to our team</h2>
            <p className="mt-4 leading-7 text-muted">Tell us what you want to build, who will use it and where you need help.</p>
          </div>
          <a href="mailto:support@3ttechgroup.com" className="inline-flex items-center gap-2 font-semibold text-brand-700 hover:underline">
            support@3ttechgroup.com <Icon name="diagonal" size={18} />
          </a>
        </Container>
      </section>
    </>
  );
}
