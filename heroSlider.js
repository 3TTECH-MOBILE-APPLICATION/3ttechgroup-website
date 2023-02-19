import { easeOut, interpolate, throttle, THROTTLE_INTERVAL } from "./utils";

const hero = document.querySelector(".hero");
const heroHeight = hero.clientHeight;

// define the mouse position and element position variables
let mousePos = { x: 180, y: 0 };
let elemPos = { x: 180, y: 0 };
// update the element position using the throttling and interpolation functions
const updateElemPos = () => {
  elemPos = interpolate(elemPos, mousePos, easeOut);
  const root = document.documentElement;
  if (elemPos.y < heroHeight) {
    root.style.setProperty("--hero-slider-size", "40px");
  } else {
    root.style.setProperty("--hero-slider-size", "0px");
  }
  // Update the value of the --x variable
  root.style.setProperty("--hero-slider-x", elemPos.x + "px");

  // Update the value of the --y variable
  root.style.setProperty("--hero-slider-y", elemPos.y - 100 + "px");
  // update the element position using the elemPos values
  // ...
  requestAnimationFrame(updateElemPos);
};

// call the throttling function to limit the frequency of the updates
const throttledUpdateElemPos = throttle(updateElemPos, THROTTLE_INTERVAL);

// start the animation loop
requestAnimationFrame(throttledUpdateElemPos);

export function setupHeroSlider() {
  const body = document.querySelector("body");
  body.addEventListener("mousemove", (e) => {
    mousePos = { x: e.pageX, y: e.pageY };
  });
}
