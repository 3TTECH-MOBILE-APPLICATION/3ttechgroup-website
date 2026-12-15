import { Link, useParams } from "react-router-dom";
import ButtonLink from "../components/ButtonLink";
import Container from "../components/Container";
import Dashboard from "../components/Dashboard";
import Icon from "../components/Icon";
import PageHero from "../components/PageHero";
import ProductShowcase, { CabinetStory } from "../components/ProductShowcase";
import Reveal from "../components/Reveal";
import Visual from "../components/Visual";
import { useBasket } from "../context/BasketContext";
import { alarmSystem, connectedDevices, fixtureProducts, homeControls } from "../data/site";

const cameraStory = {
  slug: "poe-camera", solution: "security",
  headline: "Which entrance did the courier use?",
  story: "A parcel arrives just before closing. The authorised duty manager checks the relevant CCTV clip and directs the collection team to the right entrance.",
  scene: "security",
} as const;

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = fixtureProducts.find(item => item.slug === slug);
  const { addItem, items } = useBasket();
  if (!product) return <PageHero title="Product not found" description="This product is outside the current catalogue." />;

  const device = connectedDevices.find(item => item.slug === slug);
  const example = [...homeControls, alarmSystem, cameraStory].find(item => item.slug === slug);
  const isInBasket = items.some(item => item.slug === product.slug);
  const cabinet = slug === "medical-cabinet";
  const gateway = slug === "universal-gateway";
  const industry = example?.solution ?? device?.solution ?? (slug === "gps-collar" ? "smart-farm" : slug === "rfid-reader" ? "smart-workplace" : slug === "asset-tracker" ? "trailer-telematics" : "smart-home");

  return (
    <>
      {cabinet || gateway ? (
        <ProductShowcase key={slug} product={cabinet ? "cabinet" : "gateway"} />
      ) : (
        <PageHero title={product.name} description={product.summary} image={product.slug}>
          <p className="w-full text-sm leading-6 text-muted">
            {(device || homeControls.some(item => item.slug === slug) || slug === "rfid-reader" || slug === "gps-collar") && "The photograph shows example hardware. "}
            {slug === "alarm-system" && "The photograph shows an example motion sensor from an alarm system. "}
            The proposed 3T design still requires testing.
          </p>
          <ButtonLink to={`/configure?industry=${industry}&device=${slug}`}>
            Build your system <Icon name="arrow" size={17} />
          </ButtonLink>
          <ButtonLink variant="secondary" to={`/solutions/${industry}`}>
            {industry === "smart-home" ? "Explore smart home" : "Explore the solution"}
          </ButtonLink>
        </PageHero>
      )}
      {cabinet && <><CabinetStory /><Dashboard industry="care-homes" /></>}
      {example && (
        <section className="bg-ink text-white">
          <Container className="story-pair">
            <div>
              <h2 className="section-title">{example.headline}</h2>
              <p className="mb-6 mt-5 text-lg leading-8 text-white/75">{example.story}</p>
              <Link className="inline-flex items-center gap-2 font-semibold" to={`/products/gateway?example=${industry}#mobile-apps`}>
                Preview the mobile app <Icon name="arrow" size={17} />
              </Link>
            </div>
            <Visual name={example.scene} className="story-photo" />
          </Container>
        </section>
      )}
      {device && !cabinet && (
        <section className="bg-ink text-white">
          <Container className="story-pair">
            <div>
              <h2 className="section-title">{slug === "smart-bulb" ? "A softer light as the evening draws in." : "Leave the desk. Switch off on schedule."}</h2>
              <p className="mb-6 mt-5 text-lg leading-8 text-white/75">{slug === "smart-bulb"
                ? "The proposed lighting schedule would let you choose a brightness for each room and check when the lamp last responded."
                : "You could set the study lamp to switch off at a regular time and check the last event on your local dashboard."}</p>
              <Link className="inline-flex items-center gap-2 font-semibold" to="/products/software">Try the dashboard preview <Icon name="arrow" size={17} /></Link>
            </div>
            <Visual name={slug === "smart-bulb" ? "home-tablet" : "smart-devices"} className="story-photo" />
          </Container>
        </section>
      )}
      <section className="bg-white">
        <Container className="story-pair">
          <div>
            <h2 className="text-3xl font-semibold">Specification review</h2>
            <Reveal as="ul" className="mt-6 divide-y divide-line border-y border-line">
              {product.specs.map(spec => <li key={spec} className="py-4 text-muted">{spec}</li>)}
            </Reveal>
          </div>
          <div>
            <h2 className="text-3xl font-semibold">Request a quote</h2>
            <p className="my-6 leading-7 text-muted">
              Add this product to your basket for a pricing and availability enquiry. The design still needs qualification before sale.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              {isInBasket ? (
                <ButtonLink to="/basket">Review quote basket <Icon name="arrow" size={17} /></ButtonLink>
              ) : (
                <button type="button" onClick={() => addItem(product.slug)}
                  className="action bg-brand-600 text-white hover:bg-brand-700">
                  <Icon name="bag" size={18} /> Add to basket
                </button>
              )}
              <Link to="/shop" className="story-link">Continue shopping <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
