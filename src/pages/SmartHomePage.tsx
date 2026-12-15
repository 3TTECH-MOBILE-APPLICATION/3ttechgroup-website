import { useState } from "react";
import { homeControls } from "../data/site";
import { Link } from "react-router-dom";
import Container from "../components/Container";
import Cutaway from "../components/Cutaway";
import Dashboard from "../components/Dashboard";
import Icon from "../components/Icon";
import Visual from "../components/Visual";

function HomeRoutines() {
  const [active, select] = useState(0);
  const control = homeControls[active];
  return (
    <section className="bg-white" aria-labelledby="routines-title">
      <Container className="story-pair">
        <div>
          <h2 className="section-title" id="routines-title">Heating, cooling and electricity</h2>
          <p className="intro text-muted">Explore how a smart thermostat, smart AC and an electricity monitor could work with the gateway.</p>
          <div className="choice-row mt-5" role="group" aria-label="Home routines">
            {homeControls.map((item, index) => (
              <button key={item.slug} aria-pressed={index === active} onClick={() => select(index)}>{item.label}</button>
            ))}
          </div>
          <div aria-live="polite">
            <div key={control.slug} className="enter">
              <h3 className="mb-3 mt-6 text-2xl font-semibold">{control.headline}</h3>
              <p className="leading-7 text-muted">{control.story}</p>
              <Link className="story-link mt-5" to={`/shop/product/${control.slug}`}>
                {control.name} <Icon name="arrow" size={16} />
              </Link>
            </div>
          </div>
        </div>
        <Visual className="story-photo enter" key={control.slug} name={control.slug} />
      </Container>
    </section>
  );
}

export default function SmartHomePage() {
  return (
    <>
      <Cutaway industry="smart-home" />
      <HomeRoutines />
      <section className="bg-warm">
        <Container className="story-pair">
          <Visual className="story-photo" name="home-tablet" />
          <div>
            <h2 className="section-title">Settle in for the evening.</h2>
            <p className="intro">The lounge lamp dims at a quarter past eight. The desk lamp switches off later. With a schedule stored on the gateway, either routine could run during an internet outage.</p>
            <p className="my-6 leading-7 text-muted">For the planned residential pilot, we’ll check each model, fitting and wireless link. Camera placement and recording permissions need a separate review.</p>
            <div className="flex flex-wrap gap-6">
              <Link className="story-link" to="/shop/product/smart-bulb">Smart bulb <Icon name="arrow" size={16} /></Link>
              <Link className="story-link" to="/shop/product/smart-socket">Smart socket <Icon name="arrow" size={16} /></Link>
              <Link className="story-link" to="/compatibility">Check compatibility <Icon name="arrow" size={16} /></Link>
              <Link className="story-link" to="/products/gateway?example=smart-home#mobile-apps">Gateway mobile app <Icon name="diagonal" size={16} /></Link>
            </div>
          </div>
        </Container>
      </section>
      <Dashboard industry="smart-home" />
    </>
  );
}
