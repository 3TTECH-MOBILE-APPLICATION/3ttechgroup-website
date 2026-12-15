import MobileApps from "../components/MobileApps";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Ecosystem from "../components/Ecosystem";
import GatewayHero from "../components/GatewayHero";
import Icon from "../components/Icon";
import Industries from "../components/Industries";
import Reveal from "../components/Reveal";
import Visual from "../components/Visual";

export default function HomePage() {
  return (
    <>
      <GatewayHero />
      <Industries />
      <Ecosystem />
      <section className="bg-white">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 lg:gap-20">
          <Reveal><Visual name="factory-tablet" className="w-full rounded-2xl" /></Reveal>
          <div>
            <h2 className="section-title">Engineering services</h2>
            <p className="my-5 leading-7 text-muted">
              Our engineers and product managers help plan networks, build applications and bring connected systems together.
            </p>
            <Link to="/services" className="inline-flex items-center gap-2 font-semibold text-brand-700">
              Explore our services <Icon name="arrow" size={18} />
            </Link>
          </div>
        </Container>
      </section>
      <MobileApps />
    </>
  );
}
