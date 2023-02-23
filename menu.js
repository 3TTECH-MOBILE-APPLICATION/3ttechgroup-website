import { debounce } from "./utils";

const headerNav = document.querySelector(".header__nav");
const headerNavItems = document.querySelectorAll(".header__nav_item");

const activateMenuItem = function (item) {
  headerNavItems.forEach((item) => {
    item.classList.remove("header__nav_item--active");
  });
  item.classList.add("header__nav_item--active");
};

const navItemsPositions = {
  home: 0,
  about: -20,
  services: -60,
  // projects: 0,
  contact: -85,
};
const moveMenuNav = function (item) {
  headerNav.style.transform = `translateY(${
    navItemsPositions[item.dataset.target]
  }%)`;
};
const handleMenuItemClick = function () {
  headerNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      activateMenuItem(item);
    });
    item.addEventListener("mouseenter", () => {
      headerNav.classList.add("header__nav--open");
    });
  });
};

const monitorScroll = function () {
  // Get references to each section element
  const home = document.getElementById("home");
  const about = document.getElementById("about");
  const services = document.getElementById("services");
  // const projects = document.getElementById("projects");
  const contact = document.getElementById("contact");

  // Set up an IntersectionObserver with a threshold of 50%
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.intersectionRatio >= 0.25) {
          // The section is at least 50% visible in the viewport
          console.log(`You have scrolled to section ${entry.target.id}`);
          const item = document.querySelector(
            `[data-target=${entry.target.id}]`
          );
          activateMenuItem(item);
          debounce(moveMenuNav(item), 200000);
        }
      });
    },
    { threshold: 0.25 }
  );

  // Observe each section element
  observer.observe(home);
  observer.observe(about);
  observer.observe(services);
  // observer.observe(projects);
  observer.observe(contact);
};

export function setupMenu() {
  // handleMenuItemClick();
  monitorScroll();
  // Monitor the current page scroll and check what section is visible
  // window.addEventListener("scroll", () => {
  //   const headerNav = document.querySelector(".header__nav");
  //   const headerNavItems = document.querySelectorAll(".header__nav_item");
  // });
}
