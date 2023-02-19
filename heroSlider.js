export function setupHeroSlider() {
  // monitor mouse position in hero
  const root = document.documentElement;

  const body = document.querySelector("body");
  const hero = document.querySelector(".hero");
  const heroSlider = document.querySelector(".hero__content--front");
  body.addEventListener("mousemove", (e) => {
    const x = e.pageX;
    const y = e.pageY;
    // Update the value of the --x variable
    root.style.setProperty("--hero-slider-x", x + "px");

    // Update the value of the --y variable
    root.style.setProperty("--hero-slider-y", y + "px");
    // heroSlider.style.clipPath = "circle(70px at " + x + "px " + y + "px)";
    // heroSlider.style.clipPath = `polygon(0 0, ${
    //   (x / heroWidth) * 100 + 8
    // }% 0, ${(x / heroWidth) * 100 - 1}% 100%, 0 100%)`;
  });
}
