import Icon from "../components/Icon";
import { useBasket } from "../context/BasketContext";
import Reveal from "../components/Reveal";
import { Link, useParams } from "react-router-dom";
import Container from "../components/Container";
import PageHero from "../components/PageHero";
import Visual from "../components/Visual";
import { fixtureProducts } from "../data/site";

export default function MarketplacePage() {
  const { items, addItem } = useBasket();
  const { category } = useParams();
  const filter = category?.toLowerCase();
  const products = fixtureProducts.filter(product =>
    !filter || product.category.toLowerCase() === filter || product.slug === filter,
  );
  const active = filter ? products[0]?.category : "All";

  return (
    <>
      <PageHero title="Hardware marketplace" image="smart-devices"
        description="Choose devices and request a quote for your basket. We will review pricing, compatibility and availability. Designs are proposed and photographs are illustrative."
      >
        <Link className="action bg-brand-600 text-white hover:bg-brand-700" to="/basket">
          <Icon name="bag" size={18} /> Review quote basket
        </Link>
      </PageHero>
      <section>
        <Container className="py-12">
          <div className="mb-8 flex flex-wrap gap-2">
            {["All", ...new Set(fixtureProducts.map(item => item.category))].map(label => (
              <Link key={label} to={label === "All" ? "/shop" : `/shop/${label.toLowerCase()}`}
                aria-current={label === active ? "page" : undefined}
                className="rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-white">
                {label}
              </Link>
            ))}
          </div>
          <Reveal stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(product => (
              <article key={product.slug} className="flex flex-col overflow-hidden rounded-xl border border-line bg-white hover:border-brand-500">
                <Link className="group flex flex-1 flex-col" to={`/shop/product/${product.slug}`}>
                  <div className="overflow-hidden">
                    <Visual name={product.slug} sizes="(min-width: 1024px) 310px, (min-width: 640px) 46vw, 95vw"
                      className="w-full transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-xl font-semibold">{product.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-muted">{product.summary}</p>
                  </div>
                </Link>
                <div className="mx-5 flex items-center justify-between gap-2 border-t border-line py-3 text-sm font-semibold">
                  <Link className="py-2 text-muted hover:text-ink" to={`/shop/product/${product.slug}`} aria-label={`Details for ${product.name}`}>Details</Link>
                  {items.some(item => item.slug === product.slug) ? (
                    <Link className="story-link py-2" to="/basket">View basket <Icon name="arrow" size={16} /></Link>
                  ) : (
                    <button className="story-link py-2" aria-label={`Add ${product.name} to basket`} onClick={() => addItem(product.slug)}>
                      <Icon name="plus" size={16} />Add to basket
                    </button>
                  )}
                </div>
              </article>
            ))}
          </Reveal>
          {!products.length && <h2 className="text-2xl font-semibold">No concepts in this category</h2>}
        </Container>
      </section>
    </>
  );
}
