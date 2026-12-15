import { Link } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import Visual from "../components/Visual";
import { useBasket } from "../context/BasketContext";

export default function BasketPage() {
  const { items, count, removeItem, setQuantity } = useBasket();

  return (
    <Container className="py-12 lg:py-20">
      <h1 className="story-title">Your basket</h1>
      {items.length ? (
        <div className="mt-9 grid items-start gap-10 lg:grid-cols-[1.65fr_1fr] lg:gap-16">
          <div>
            <Reveal as="ul" className="divide-y divide-line border-y border-line">
              {items.map(item => (
                <li key={item.slug} className="flex flex-wrap items-center gap-4 py-5 sm:gap-6">
                  <Visual name={item.slug} className="w-24 rounded-xl sm:w-32" sizes="128px" />
                  <div className="min-w-32 flex-1">
                    <Link className="text-lg font-semibold hover:text-brand-700" to={`/shop/product/${item.slug}`}>{item.name}</Link>
                    <p className="mt-1 text-sm text-muted">{item.slug === "universal-gateway" ? "3T mobile app included" : item.category}</p>
                  </div>
                  <div className="flex w-full items-center justify-between gap-5 sm:w-auto">
                    <div role="group" aria-label={`Quantity for ${item.name}`} className="flex items-center rounded-lg border border-line bg-white">
                      <button className="size-10 text-xl disabled:text-gray-400" aria-label={`Decrease ${item.name} quantity`}
                        disabled={item.quantity === 1} onClick={() => setQuantity(item.slug, item.quantity - 1)}>−</button>
                      <span className="min-w-8 text-center font-semibold tabular-nums">{item.quantity}</span>
                      <button className="size-10 text-xl disabled:text-gray-400" aria-label={`Increase ${item.name} quantity`}
                        disabled={item.quantity === 999} onClick={() => setQuantity(item.slug, item.quantity + 1)}>+</button>
                    </div>
                    <button className="py-2 text-sm text-muted hover:text-ink hover:underline" aria-label={`Remove ${item.name}`}
                      onClick={() => removeItem(item.slug)}>Remove</button>
                  </div>
                </li>
              ))}
            </Reveal>
            <Link to="/shop" className="story-link mt-6">Continue shopping <Icon name="arrow" size={16} /></Link>
          </div>
          <aside className="rounded-2xl border border-line bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold">Your quote</h2>
              <span aria-live="polite" className="text-sm text-muted">{count} {count === 1 ? "item" : "items"}</span>
            </div>
            <p className="my-5 leading-7 text-muted">We will review your selection for pricing, availability and compatibility. Requesting a quote does not place an order.</p>
            <ButtonLink className="w-full" to="/checkout">Request a quote <Icon name="arrow" size={17} /></ButtonLink>
            <button disabled className="mt-3 flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-warm text-sm font-semibold text-muted">
              Pay now <span className="border-l border-line pl-3 font-normal">Coming soon</span>
            </button>
          </aside>
        </div>
      ) : (
        <div className="mt-8 border-t border-line pt-9">
          <h2 className="text-2xl font-semibold">Your basket is empty</h2>
          <p className="my-5 text-muted">Choose the hardware you would like a quote for.</p>
          <ButtonLink to="/shop">Browse hardware <Icon name="arrow" size={17} /></ButtonLink>
        </div>
      )}
    </Container>
  );
}
