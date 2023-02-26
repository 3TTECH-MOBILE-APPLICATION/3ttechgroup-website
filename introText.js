import "splitting/dist/splitting.css";
import "splitting/dist/splitting-cells.css";
import Splitting from "splitting";
import gsap from "gsap";
import DrawSVGPlugin from "./DrawSVGPlugin";
import { IO } from "./utils";

export function setupIntroText() {
  //   window.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(DrawSVGPlugin);
  split();
  // const scroll = new LocomotiveScroll({
  //   el: document.querySelector("[data-scroll-container]"),
  //   smooth: true,
  //   lerp: 0.09,
  // });
  // setTimeout(() => {
  //   scroll.update();
  // }, 1000);
  //   });
}

const split = () => {
  const p = document.querySelectorAll("[data-animation='paragraph']");
  const H = document.querySelectorAll("[data-animation='header']");
  const D = document.querySelectorAll("[data-animation='design']");
  const f = document.querySelectorAll("[data-animation='fade']");
  p.forEach((item) => {
    const line = Splitting({
      target: item,
      by: "lines",
    });
    line.forEach((splitResult) => {
      const wrappedLines = splitResult.words
        .map(
          (wordsArr) => `
                         <span class="word_wrap">
                               ${wordsArr.outerHTML}
                          </span>`
        )
        .join("");
      splitResult.el.innerHTML = wrappedLines;
    });

    gsap.set(item.querySelectorAll(".word"), {
      yPercent: 105,
      opacity: 0,
      rotateX: 50,
      transformStyle: "preserve-3d",
    });
    IO(item, { threshold: 0.8 }).then(() => {
      const elem = item.querySelectorAll(".word");
      gsap.to(elem, {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        stagger: elem.length > 100 ? 0.02 : 0.03,
        duration: elem.length > 100 ? 0.65 : 0.75,
        ease: "easeOut",
      });
    });
  });

  H.forEach((item) => {
    Splitting({
      target: item,
      by: "chars",
    });
    gsap.set(item.querySelectorAll(".char"), {
      opacity: 0,
      yPercent: 100,
      transformStyle: "preserve-3d",
    });
    IO(item, {
      threshold: 1,
    }).then(() => {
      const elem = item.querySelectorAll(".char");
      gsap.to(elem, {
        opacity: 1,
        yPercent: 0,
        stagger: elem.length > 100 ? 0.01 : 0.02,
        duration: elem.length > 100 ? 0.5 : 0.6,
        ease: "easeOut",
      });
    });
  });

  D.forEach((item) => {
    const paths = item.querySelectorAll("path");

    const fills = Array.from(paths).map((path) => {
      return window.getComputedStyle(path).fill;
    });
    const timeline = gsap.timeline();
    gsap.set(paths, {
      ease: "easeOut",
      scale: 0.7,
      drawSVG: "0% 0%",
      autoAlpha: 0,
      clipPath: true,
      fill: "transparent",
    });
    //   IO(item, {
    //     threshold: 1,
    //   }).then(() => {
    timeline
      .to(paths, {
        duration: 2,
        autoAlpha: 1,
        ease: "easeOut",
        drawSVG: "0% 100%",
        stroke: (i) => fills[i],
        // fill: (i) => fills[i],
        //   rotate: 360,
        scale: 1,
      })
      .to(paths, {
        duration: 2,
        ease: "easeOut",
        drawSVG: "0% 0%",
        fill: (i) => fills[i],
      });
    //   });
  });

  f.forEach((item) => {
    gsap.set(item, {
      autoAlpha: 0,
      yPercent: 50,
      transformStyle: "preserve-3d",
    });
    IO(item, { threshold: 0.3 }).then(() => {
      gsap.to(item, {
        autoAlpha: 1,
        yPercent: 0,
        duration: item.length > 100 ? 0.5 : 0.6,
        ease: "easeOut",
      });
    });
  });
};
