import MobileApps from "../components/MobileApps";
import { Link, useLocation } from "react-router-dom";
import Container from "../components/Container";
import ProductShowcase from "../components/ProductShowcase";
import Dashboard from "../components/Dashboard";
import Icon from "../components/Icon";
import Visual from "../components/Visual";

export default function GatewayPage() {
  const { search } = useLocation();
  return (
    <>
      <ProductShowcase product="gateway" />
      <MobileApps key={search} />
      <section className="bg-white">
        <Container className="story-pair">
          <Visual className="story-photo" name="apartment" />
          <div>
            <h2 className="section-title">From the front door to the study.</h2>
            <p className="intro">A door contact sends a change to the gateway. A lamp receives its evening schedule. Explore what each device would need for power and connectivity.</p>
            <div className="mt-7 flex flex-wrap gap-6">
              <Link className="story-link" to="/solutions/smart-home">Explore a home <Icon name="arrow" size={16} /></Link>
              <Link className="story-link" to="/solutions/care-homes">Explore a care home <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </Container>
      </section>
      <Dashboard />
      <Container className="py-14 lg:py-20">
        <h2 className="section-title">Hardware qualification</h2>
        <p className="mt-5 max-w-2xl leading-7 text-muted">The render and 3D model illustrate a design concept. Port layout, power requirements and capabilities may change after engineering review.</p>
        <p className="my-4 font-medium">Not available for purchase.</p>
        <a className="story-link" href="mailto:support@3ttechgroup.com?subject=Gateway%20technical%20review">Request a technical review <Icon name="diagonal" size={16} /></a>
      </Container>
    </>
  );
}
