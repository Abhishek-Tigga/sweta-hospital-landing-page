const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!prefersReducedMotion.matches) {
  document.querySelectorAll("[data-doctor-marquee]").forEach((marquee) => {
    let pauseTimer;

    const pause = () => {
      clearTimeout(pauseTimer);
      marquee.classList.add("is-paused");
    };

    const resume = () => {
      clearTimeout(pauseTimer);
      pauseTimer = window.setTimeout(() => {
        marquee.classList.remove("is-paused");
      }, 1200);
    };

    marquee.addEventListener("pointerdown", pause, { passive: true });
    marquee.addEventListener("pointerup", resume, { passive: true });
    marquee.addEventListener("pointercancel", resume, { passive: true });
    marquee.addEventListener("pointerleave", resume, { passive: true });
    marquee.addEventListener("focusin", pause);
    marquee.addEventListener("focusout", resume);
  });
}
