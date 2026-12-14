import { Link } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import { useBasket } from "../context/BasketContext";

export default function BasketPage() {
  const { items, removeItem } = useBasket();

  return (
    <>
      <PageHero
        title="Fixture basket"
        description="A development-only basket interface. It does not reserve stock or create a commercial order."
        status="Development fixture"
      />
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          {items.length > 0 ? (
            <div className="grid gap-6">
              {items.map((item) => (
                <article
                  key={item.slug}
                  className="flex flex-col gap-5 border border-line bg-white p-7 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h2 className="text-2xl font-semibold">{item.name}</h2>
                    <p className="mt-2 text-muted">
                      Fixture price pending · Not commercially available
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.slug)}
                    className="border border-line px-4 py-2 font-semibold hover:border-ink"
                  >
                    Remove
                  </button>
                </article>
              ))}
              <Link
                to="/checkout"
                className="w-fit bg-brand-600 px-5 py-3 font-semibold text-white hover:bg-brand-700"
              >
                View development checkout
              </Link>
            </div>
          ) : (
            <div className="border border-line bg-white p-8">
              <h2 className="text-2xl font-semibold">Basket is empty</h2>
              <p className="mt-4 text-muted">
                Browse the development fixture catalogue to add a product.
              </p>
              <Link
                to="/shop"
                className="mt-6 inline-block font-semibold text-brand-700"
              >
                Browse fixtures →
              </Link>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
