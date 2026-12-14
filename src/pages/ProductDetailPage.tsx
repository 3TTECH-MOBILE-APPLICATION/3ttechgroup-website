import { useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import { useBasket } from "../context/BasketContext";
import { fixtureProducts } from "../data/site";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = fixtureProducts.find((item) => item.slug === slug);
  const { addItem, items } = useBasket();

  if (!product) {
    return (
      <PageHero
        title="Fixture product not found"
        description="This development fixture is not included in the current catalogue."
      />
    );
  }

  const isInBasket = items.some((item) => item.slug === product.slug);

  return (
    <>
      <PageHero
        title={product.name}
        description={product.summary}
        status={product.status}
      >
        <button
          type="button"
          disabled={isInBasket}
          onClick={() => addItem(product.slug)}
          className="bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-muted"
        >
          {isInBasket ? "Added to fixture basket" : "Add fixture to basket"}
        </button>
      </PageHero>
      <section>
        <Container className="grid gap-12 py-section-y sm:py-section-y-lg lg:grid-cols-2">
          <div className="border border-line bg-warm p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              Concept visual
            </p>
            <div className="mt-8 h-64 border border-line bg-white" />
            <p className="mt-5 text-sm leading-6 text-muted">
              Original placeholder only. No commercial product photograph is
              represented.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Fixture specification</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {product.specs.map((spec) => (
                <li key={spec} className="py-4 text-muted">
                  {spec}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-l-2 border-brand-500 pl-5">
              <p className="font-semibold">Commercial status</p>
              <p className="mt-2 leading-7 text-muted">
                Not available for purchase. Qualification, price, stock and
                compatibility evidence remain pending.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
