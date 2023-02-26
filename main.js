// import './style.css'
// import javascriptLogo from './javascript.svg'
// import { setupCounter } from './counter.js'
import Aos from "aos";
import "aos/dist/aos.css";
import VanillaTilt from "vanilla-tilt";
import { setupCursor } from "./cursor.js";
import { setupHeroSlider } from "./heroSlider.js";
import { setupIntroText } from "./introText.js";
import { setupMenu } from "./menu.js";
import { setupSmoothScroll } from "./smoothScroll.js";

setupMenu();
setupHeroSlider();
setupSmoothScroll();
setupCursor();
setupIntroText();
Aos.init();
VanillaTilt.init(document.querySelectorAll(".card"), {
  // max: 25,
  // speed: 400,
  glare: true,
  scale: 1.05,
  "max-glare": 0.9,
  reverse: true,
  //   easing: "cubic-bezier(0.645, 0.045, 0.355, 1)",
});
