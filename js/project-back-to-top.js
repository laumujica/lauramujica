// Reveal the control after the reader scrolls down a project page.
const projectBackToTop = document.querySelector(".project-back-to-top");
if (projectBackToTop) {
  const updateProjectBackToTop = () => {
    const scrollableDistance = document.documentElement.scrollHeight - window.innerHeight;
    const showAfter = Math.min(480, Math.max(1, scrollableDistance / 3));
    projectBackToTop.classList.toggle("is-visible", window.scrollY >= showAfter);
  };
  window.addEventListener("scroll", updateProjectBackToTop, { passive: true });
  projectBackToTop.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  });
  updateProjectBackToTop();
}
