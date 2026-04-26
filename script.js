const body = document.body;
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
const magneticItems = document.querySelectorAll(".magnetic");
const revealItems = document.querySelectorAll(".reveal");
const cursorTargets = document.querySelectorAll("[data-cursor]");

const cursorState = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  ringX: window.innerWidth / 2,
  ringY: window.innerHeight / 2
};

const moveCursor = (event) => {
  cursorState.x = event.clientX;
  cursorState.y = event.clientY;
  cursorDot.style.transform = `translate(${cursorState.x}px, ${cursorState.y}px)`;
};

const renderRing = () => {
  cursorState.ringX += (cursorState.x - cursorState.ringX) * 0.16;
  cursorState.ringY += (cursorState.y - cursorState.ringY) * 0.16;
  cursorRing.style.transform = `translate(${cursorState.ringX}px, ${cursorState.ringY}px)`;
  window.requestAnimationFrame(renderRing);
};

window.addEventListener("mousemove", moveCursor);
window.requestAnimationFrame(renderRing);

cursorTargets.forEach((item) => {
  item.addEventListener("mouseenter", () => body.classList.add("cursor-active"));
  item.addEventListener("mouseleave", () => body.classList.remove("cursor-active"));
});

magneticItems.forEach((item) => {
  item.addEventListener("mousemove", (event) => {
    const bounds = item.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);
    item.style.transform = `translate(${offsetX * 0.09}px, ${offsetY * 0.09}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "";
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18
  }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
  revealObserver.observe(item);
});
