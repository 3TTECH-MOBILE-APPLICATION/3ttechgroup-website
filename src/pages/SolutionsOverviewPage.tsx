import { Link } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import { solutions } from "../data/site";

export default function SolutionsOverviewPage() {
  return (
    <>
      <PageHero
        title="Connected infrastructure for every environment"
        description="Explore proposed workflows across homes, education, agriculture, transport, healthcare, industry and commercial buildings."
      />
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((solution) => (
              <Link
                key={solution.slug}
                to={`/solutions/${solution.slug}`}
                className="border border-line bg-white p-7 hover:border-ink"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  {solution.status}
                </p>
                <h2 className="mt-5 text-2xl font-semibold">
                  {solution.title}
                </h2>
                <p className="mt-4 leading-7 text-muted">
                  {solution.summary}
                </p>
                <span className="mt-6 inline-block font-semibold text-brand-700">
                  View workflow →
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
