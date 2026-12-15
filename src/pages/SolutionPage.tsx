import { Link, useParams } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import Cutaway from "../components/Cutaway";
import Dashboard from "../components/Dashboard";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import ServiceStory from "../components/ServiceStory";
import { solutions } from "../data/site";
import SmartHomePage from "./SmartHomePage";

export default function SolutionPage() {
  const { slug } = useParams();
  const solution = solutions.find(item => item.slug === slug);
  if (!solution) return <PageHero title="Solution not found" description="This solution is outside the current catalogue." />;
  if (slug === "smart-home") return <SmartHomePage />;

  const care = slug === "care-homes";
  const plan = `/configure?industry=${solution.slug}`;
  return (
    <>
      {care ? <Cutaway industry="care-homes" /> : (
        <PageHero image={solution.slug} title={solution.title} description={solution.summary}>
          <ButtonLink to={plan}>Build your system <Icon name="arrow" size={17} /></ButtonLink>
          <a href={`mailto:support@3ttechgroup.com?subject=${encodeURIComponent(solution.title)}%20enquiry`}
            className="action border border-line hover:border-ink">Discuss this solution</a>
        </PageHero>
      )}
      <ServiceStory solution={solution} />
      {care && <Dashboard industry="care-homes" />}
      <section className="border-t border-line bg-white">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-9 md:grid-cols-2 lg:gap-20">
            {[
              { title: "Proposed equipment", rows: solution.hardware },
              { title: "What needs review", rows: solution.constraints },
            ].map(({ title, rows }) => (
              <div key={title}>
                <h2 className="text-2xl font-semibold">{title}</h2>
                <Reveal as="ul" className="mt-5 divide-y divide-line border-y border-line text-muted">
                  {rows.map(item => <li key={item} className="py-4">{item}</li>)}
                </Reveal>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink to={plan}>Configure for {solution.shortTitle.toLowerCase()} <Icon name="arrow" size={17} /></ButtonLink>
            {slug === "healthcare" && <Link className="story-link" to="/solutions/care-homes">Explore care home cabinets →</Link>}
            <Link to="/compatibility" className="story-link">Check compatibility requirements →</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
