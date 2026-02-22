(() => {
  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  const nav = document.querySelector("#nav");
  const navBtn = document.querySelector(".navbtn");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  function setNav(open) {
    if (!nav || !navBtn) return;
    nav.classList.toggle("is-open", open);
    navBtn.setAttribute("aria-expanded", String(open));
    navBtn.classList.toggle("is-open", open);
  }

  if (navBtn && nav) {
    navBtn.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      setNav(open);
    });

    nav.addEventListener("click", (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) setNav(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setNav(false);
    });

    document.addEventListener("click", (e) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (nav.contains(target) || navBtn.contains(target)) return;
      setNav(false);
    });
  }

  // Reveals
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
    );

    revealEls.forEach((el, idx) => {
      el.style.transitionDelay = `${Math.min(idx * 55, 280)}ms`;
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Active link
  const sectionIds = navLinks
    .map((a) => a.getAttribute("href"))
    .filter((href) => href && href.startsWith("#"))
    .map((href) => href.slice(1));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter((el) => el instanceof HTMLElement);

  function clearActive() {
    navLinks.forEach((a) => a.classList.remove("is-active"));
  }

  function setActive(id) {
    clearActive();
    const link = navLinks.find((a) => a.getAttribute("href") === `#${id}`);
    if (link) link.classList.add("is-active");
  }

  if (sections.length && "IntersectionObserver" in window) {
    const sIO = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));

        if (!visible.length) return;
        const top = visible[0].target;
        if (top instanceof HTMLElement && top.id) setActive(top.id);
      },
      { threshold: [0.3, 0.6], rootMargin: "-20% 0px -55% 0px" }
    );

    sections.forEach((s) => sIO.observe(s));
  }
})();
