import { easeOut, interpolate, throttle, THROTTLE_INTERVAL } from "./utils";

// define the mouse position and element position variables
let mousePos = { x: 0, y: 0 };
let elemPos = { x: 0, y: 0 };

// update the element position using the throttling and interpolation functions
const updateElemPos = () => {
  elemPos = interpolate(elemPos, mousePos, easeOut);
  const root = document.documentElement;
  // Update the value of the --x variable
  root.style.setProperty("--mouse-x", elemPos.x + "px");

  // Update the value of the --y variable
  root.style.setProperty("--mouse-y", elemPos.y + "px");
  // update the element position using the elemPos values
  // ...
  requestAnimationFrame(updateElemPos);
};

export function setupCursor() {
  const body = document.querySelector("body");
  body.addEventListener("mousemove", (e) => {
    mousePos = { x: e.pageX, y: e.pageY };
  });
}

// call the throttling function to limit the frequency of the updates
const throttledUpdateElemPos = throttle(updateElemPos, THROTTLE_INTERVAL);

// start the animation loop
requestAnimationFrame(throttledUpdateElemPos);
