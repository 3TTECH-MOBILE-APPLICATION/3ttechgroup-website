import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import { solutions } from "../data/site";

export default function SolutionPage() {
  const { slug } = useParams();
  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    return (
      <PageHero
        title="Solution not found"
        description="This proposed solution route is not included in the current fixture set."
      />
    );
  }

  return (
    <>
      <PageHero
        title={solution.title}
        description={solution.summary}
        status={solution.status}
      >
        <a
          href={`mailto:support@3ttechgroup.com?subject=${encodeURIComponent(solution.title)}%20enquiry`}
          className="inline-flex bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
        >
          Discuss this solution
        </a>
      </PageHero>

      <section className="border-b border-line bg-white">
        <Container className="grid gap-12 py-section-y sm:py-section-y-lg lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Practical workflow</h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              A proposed workflow only. Every configuration requires a survey,
              exact compatibility evidence and explicit approval.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {solution.workflow.map((step) => (
              <li key={step} className="border border-line bg-warm p-6">
                <p className="text-lg font-semibold leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <div className="grid gap-4 md:grid-cols-2">
            <article className="border border-line bg-white p-7">
              <h2 className="text-2xl font-semibold">Hardware categories</h2>
              <ul className="mt-5 space-y-3 text-muted">
                {solution.hardware.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="border border-line bg-white p-7">
              <h2 className="text-2xl font-semibold">Constraints</h2>
              <ul className="mt-5 space-y-3 text-muted">
                {solution.constraints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <div className="mt-10">
            <Link
              to="/compatibility"
              className="font-semibold text-brand-700 hover:text-brand-600"
            >
              Check compatibility requirements →
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
