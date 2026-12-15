import Container from "../components/Container";
import { IndustryCard } from "../components/Industries";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { solutions } from "../data/site";

export default function SolutionsOverviewPage() {
  return (
    <>
      <PageHero image="smart-city"
        title="Connected infrastructure for every environment"
        description="A residential pilot is planned. Contact us to discuss the other proposed solutions."
      />
      <section>
        <Container className="grid gap-x-6 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map(solution => (
            <Reveal key={solution.slug}>
              <h2><IndustryCard solution={solution} /></h2>
              <p className="mt-4 leading-7 text-muted">{solution.summary}</p>
            </Reveal>
          ))}
        </Container>
      </section>
    </>
  );
}
