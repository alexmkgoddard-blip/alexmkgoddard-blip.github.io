const sections = [...document.querySelectorAll("main section[id], main article[id]")];
const navLinks = [...document.querySelectorAll('.site-header nav a[href^="#"]')];

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        const target = link.getAttribute("href").slice(1);
        const isWork = link.getAttribute("href") === "#work" && visible.target.matches("#work, .case-study");
        const isCurrent = visible.target.id === target || isWork;

        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.2, 0.5] },
  );

  sections.forEach((section) => observer.observe(section));
}
