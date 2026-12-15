import MobileApps from "../components/MobileApps";
import Dashboard from "../components/Dashboard";
import Container from "../components/Container";
import Visual from "../components/Visual";
import ButtonLink from "../components/ButtonLink";
import Icon from "../components/Icon";

export default function SoftwarePage() {
  return (
    <>
      <Dashboard standalone />
      <section className="bg-white">
        <Container className="story-pair">
          <Visual name="factory-tablet" className="story-photo" />
          <div>
            <h2 className="section-title">Know when the last reading arrived.</h2>
            <p className="intro">On a factory floor, an old reading can look like a quiet machine. The proposed dashboard would show when each device last reported and flag gaps for review.</p>
            <p className="mb-6 mt-4 leading-7 text-muted">A gateway would collect events on site. Each organisation would decide which records, if any, could be shared remotely.</p>
            <ButtonLink to="/solutions/industrial">Explore industrial monitoring <Icon name="arrow" size={17}/></ButtonLink>
          </div>
        </Container>
      </section>
      <MobileApps />
    </>
  );
}
