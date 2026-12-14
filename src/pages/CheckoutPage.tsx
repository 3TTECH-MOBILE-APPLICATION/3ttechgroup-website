import Container from "../components/Container";
import PageHero from "../components/PageHero";

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        title="Development checkout"
        description="This interface demonstrates the planned checkout flow only. Payments, stock and commercial sales are disabled."
        status="No live payment"
      />
      <section>
        <Container className="py-section-y sm:py-section-y-lg">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="border border-line bg-white p-7">
              <h2 className="text-2xl font-semibold">Delivery and contact</h2>
              <p className="mt-4 leading-7 text-muted">
                Server-authoritative pricing, tax, stock and delivery controls
                are deferred to the approved commerce backend.
              </p>
            </div>
            <div className="border border-line bg-warm p-7">
              <h2 className="text-2xl font-semibold">Payment disabled</h2>
              <p className="mt-4 leading-7 text-muted">
                Hosted checkout, payment processing and order creation are not
                enabled in this frontend design phase.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
