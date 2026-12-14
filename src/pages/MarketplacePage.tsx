import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import { fixtureProducts } from "../data/site";

export default function MarketplacePage() {
  const { category } = useParams();
  const normalisedCategory = category?.toLowerCase();
  const products = normalisedCategory
    ? fixtureProducts.filter(
        (product) =>
          product.category.toLowerCase() === normalisedCategory ||
          product.slug === normalisedCategory,
      )
    : fixtureProducts;

  return (
    <>
      <PageHero
        title="Hardware marketplace"
        description="Development fixtures for first-party hardware listings. Prices, stock and qualification are intentionally not live."
        status="Development fixtures"
      />
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <div className="mb-10 flex flex-wrap gap-3">
            {["All", "Gateways", "Cameras", "Sensors", "Telematics"].map(
              (label) => (
                <Link
                  key={label}
                  to={label === "All" ? "/shop" : `/shop/${label.toLowerCase()}`}
                  className="border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-ink"
                >
                  {label}
                </Link>
              ),
            )}
          </div>
          {products.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Link
                  key={product.slug}
                  to={`/shop/product/${product.slug}`}
                  className="border border-line bg-white p-7 hover:border-ink"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {product.status} · {product.category}
                  </p>
                  <h2 className="mt-5 text-2xl font-semibold">
                    {product.name}
                  </h2>
                  <p className="mt-4 leading-7 text-muted">
                    {product.summary}
                  </p>
                  <p className="mt-6 text-sm font-semibold text-brand-700">
                    Fixture price pending
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="border border-line bg-white p-8">
              <h2 className="text-2xl font-semibold">No fixture products</h2>
              <p className="mt-4 text-muted">
                This category is not represented in the current development
                fixture set.
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
