import { easeOut, interpolate, throttle, THROTTLE_INTERVAL } from "./utils";

const BODY_PADDING = 45;

const hero = document.querySelector(".hero");
const heroHeight = hero.clientHeight;

// define the mouse position and element position variables
let mousePos = { x: 0, y: 0 };
let elemPos = { x: 0, y: 0 };
console.log({ heroHeight });
// update the element position using the throttling and interpolation functions
const updateElemPos = () => {
  elemPos = interpolate(elemPos, mousePos, easeOut);
  const root = document.documentElement;
  if (elemPos.y < heroHeight) {
    root.style.setProperty("--mouse-opacity", 0);
  } else {
    root.style.setProperty("--mouse-opacity", 1);
  }
  if (!(elemPos.x > window.innerWidth - BODY_PADDING)) {
    // Update the value of the --x variable
    root.style.setProperty("--mouse-x", elemPos.x + "px");

    // Update the value of the --y variable
    root.style.setProperty("--mouse-y", elemPos.y + "px");
  }
  requestAnimationFrame(updateElemPos);
};

export function setupCursor() {
  const body = document.querySelector("body");
  body.addEventListener("mousemove", (e) => {
    mousePos = { x: e.pageX, y: e.pageY };
  });
  window.addEventListener("scroll", (e) => {
    console.log("scroll", e);
  });
}

// call the throttling function to limit the frequency of the updates
const throttledUpdateElemPos = throttle(updateElemPos, THROTTLE_INTERVAL);

// start the animation loop
requestAnimationFrame(throttledUpdateElemPos);
