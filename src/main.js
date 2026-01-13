function log(height, width) {
  console.log('height :', height, 'width :', width);
}

function throttle(fn, delay) {
  let timeoutId;
  return (...args) => {
    if (!timeoutId) {
      fn(...args);
      timeoutId = setTimeout(() => {
        timeoutId = null;
      }, delay);
    }
  };
}

function initApp() {
  const throttleFn = throttle(log, 5000);
  window.addEventListener('resize', () => {
    console.log('width :', window.innerWidth);
    throttleFn(window.innerHeight, window.innerWidth);
  });
}

initApp();
