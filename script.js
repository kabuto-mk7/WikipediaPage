const globeImage = document.getElementById("globe-image");

if (globeImage) {
  const imageCandidates = [
    "Wikipedia_logo_v2_(black).svg.png",
    "puzzle-globe.png",
    "puzzle-globe.jpg",
    "puzzle-globe.jpeg",
    "wikipedia-globe.png",
    "globe.png",
    "globe.jpg"
  ];

  let index = 0;

  const tryNextImage = () => {
    if (index >= imageCandidates.length) {
      globeImage.style.display = "none";
      return;
    }

    globeImage.src = `./${imageCandidates[index]}`;
    index += 1;
  };

  globeImage.addEventListener("error", tryNextImage);
  tryNextImage();
}

const floatingLayers = {
  near: document.querySelector(".floating-text-layer.layer-near"),
  mid: document.querySelector(".floating-text-layer.layer-mid"),
  far: document.querySelector(".floating-text-layer.layer-far")
};

const hasFloatingLayers = Object.values(floatingLayers).every(Boolean);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (hasFloatingLayers && !prefersReducedMotion) {
  let rafId = null;
  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const renderParallax = () => {
    pointerX += (targetX - pointerX) * 0.08;
    pointerY += (targetY - pointerY) * 0.08;

    floatingLayers.near.style.transform = `translate3d(${pointerX * 14}px, ${pointerY * 14}px, 0)`;
    floatingLayers.mid.style.transform = `translate3d(${pointerX * 9}px, ${pointerY * 9}px, 0)`;
    floatingLayers.far.style.transform = `translate3d(${pointerX * 5}px, ${pointerY * 5}px, 0)`;

    const settledX = Math.abs(targetX - pointerX) < 0.001;
    const settledY = Math.abs(targetY - pointerY) < 0.001;

    if (!settledX || !settledY) {
      rafId = requestAnimationFrame(renderParallax);
    } else {
      rafId = null;
    }
  };

  const queueRender = () => {
    if (rafId === null) {
      rafId = requestAnimationFrame(renderParallax);
    }
  };

  window.addEventListener("mousemove", (event) => {
    const normalizedX = (event.clientX / window.innerWidth) * 2 - 1;
    const normalizedY = (event.clientY / window.innerHeight) * 2 - 1;

    targetX = clamp(normalizedX, -1, 1);
    targetY = clamp(normalizedY, -1, 1);
    queueRender();
  });

  window.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
    queueRender();
  });
}
