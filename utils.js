// set the throttling interval time in milliseconds
export const THROTTLE_INTERVAL = 16; // equivalent to 60 frames per second

// add a throttling function to limit the frequency of the mouse position updates
export const throttle = (func, delay) => {
  let timeoutId;
  return (...args) => {
    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        func.apply(this, args);
        timeoutId = null;
      }, delay);
    }
  };
};

export const debounce = (func, delay) => {
  let timer;
  return function () {
    const context = this;
    const args = arguments;
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(context, args), delay);
  };
};

// interpolate the element position between the current and target position
export const interpolate = (current, target, easing) => {
  const dx = target.x - current.x;
  const dy = target.y - current.y;
  const vx = easing(dx);
  const vy = easing(dy);
  return { x: current.x + vx, y: current.y + vy };
};

// add an easing function to control the interpolation speed and smoothness
export const easeOut = (x) => {
  //      return 1 - Math.cos((x * Math.PI) / 2);
  return (x * Math.PI) / 2;
};

export const IO = (item, options) => {
  return new Promise((resolve) => {
    const observer = new window.IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          resolve();
        }
      });
    }, options);
    observer.observe(item);
  });
};
