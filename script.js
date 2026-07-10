const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.18 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const tiltCards = document.querySelectorAll("[data-tilt]");

for (const card of tiltCards) {
  let frameId = null;

  const resetCard = () => {
    card.style.transform = "";
  };

  if (!reducedMotion) {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const tiltX = (0.5 - py) * 7;
      const tiltY = (px - 0.5) * 9;

      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        card.style.transform = `perspective(1200px) translate3d(0, -4px, 0) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      });
    });

    card.addEventListener("pointerleave", () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      resetCard();
    });
  }
}

const magneticLinks = document.querySelectorAll(".button, .topbar-cta, .brand, .nav a, .contact-link");

for (const link of magneticLinks) {
  let frameId = null;

  if (!reducedMotion) {
    link.addEventListener("pointermove", (event) => {
      const rect = link.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;

      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      frameId = requestAnimationFrame(() => {
        link.style.transform = `translate3d(${offsetX * 0.04}px, ${offsetY * 0.04}px, 0)`;
      });
    });

    link.addEventListener("pointerleave", () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }

      link.style.transform = "";
    });
  }
}

const hero = document.querySelector(".hero");
const visualFrame = document.querySelector(".visual-frame");

if (hero && visualFrame && !reducedMotion) {
  let frameId = null;

  const resetGlow = () => {
    visualFrame.style.setProperty("--mouse-x", "50%");
    visualFrame.style.setProperty("--mouse-y", "42%");
  };

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (frameId) {
      cancelAnimationFrame(frameId);
    }

    frameId = requestAnimationFrame(() => {
      visualFrame.style.setProperty("--mouse-x", `${x}%`);
      visualFrame.style.setProperty("--mouse-y", `${y}%`);
    });
  });

  hero.addEventListener("pointerleave", () => {
    if (frameId) {
      cancelAnimationFrame(frameId);
    }

    resetGlow();
  });

  resetGlow();
}
